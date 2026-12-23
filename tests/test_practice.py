import importlib.util, json, pathlib, sys, tempfile, unittest, urllib.error, urllib.request
import threading
ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'integrations'))
import practice
import server


class PracticeTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.old, practice.DATA = practice.DATA, pathlib.Path(self.tmp.name)

    def tearDown(self):
        practice.DATA = self.old
        self.tmp.cleanup()

    def test_ci_original_fails_and_fix_passes(self):
        original = practice.start('P9', 'DEVOPS-03')['conteudo']
        first = practice.verify('P9', 'DEVOPS-03', original)
        self.assertFalse(first['aprovado'])
        self.assertIn('checks', first['saida'])
        fixed = practice.verify('P9', 'DEVOPS-03', original.replace('-s checks', '-s tests'))
        self.assertTrue(fixed['aprovado'])
        self.assertIn('Ran 3 tests', fixed['saida'])
        self.assertEqual(fixed['tentativas'], 2)

    def test_ci_wrong_folder_or_removed_steps_fail(self):
        original = practice.start('P9', 'DEVOPS-03')['conteudo']
        for text in (original.replace('checks', 'app'), original.replace('checks', '../tests'),
                     'run: python -m unittest discover -s tests -v', original.replace('checks', 'tests; echo oi')):
            self.assertFalse(practice.verify('P9', 'DEVOPS-03', text)['aprovado'])

    def test_compose_original_fails_and_both_valid_fixes_pass(self):
        original = practice.start('P9', 'DEVOPS-05')['conteudo']
        self.assertFalse(practice.verify('P9', 'DEVOPS-05', original)['aprovado'])
        self.assertFalse(practice.verify('P9', 'DEVOPS-05', original.replace('8000:8000', '8080:8080'))['aprovado'])
        good = practice.verify('P9', 'DEVOPS-05', original.replace('8000:8000', '8000:8080'))
        self.assertTrue(good['aprovado'])
        self.assertIn('HTTP 200', good['saida'])
        self.assertTrue(practice.verify('P9', 'DEVOPS-05', original.replace('"8080"', '"8000"'))['aprovado'])

    def test_feedback_never_reveals_answer(self):
        original = practice.start('P9', 'DEVOPS-05')['conteudo']
        self.assertNotIn('8080', practice.verify('P9', 'DEVOPS-05', original)['saida'])

    def test_summary_counts_only_until_first_success(self):
        text = practice.start('P9', 'DEVOPS-05')['conteudo']
        practice.verify('P9', 'DEVOPS-05', text)
        practice.record('P9', 'hint', 'DEVOPS-05', {'n': 1})
        practice.verify('P9', 'DEVOPS-05', text.replace('8000:8000', '8000:8080'))
        practice.verify('P9', 'DEVOPS-05', text)
        practice.record('P9', 'hint', 'DEVOPS-05', {'n': 2})
        practice.record('P9', 'survey_post', None, {'conhecimento': dict(practice.ANSWERS), 'sus': [5, 1] * 5})
        data = practice.summary('P9')
        self.assertEqual(data['missoes']['DEVOPS-05']['tentativas_ate_aprovar'], 2)
        self.assertFalse(data['missoes']['DEVOPS-03']['concluida'])
        self.assertEqual((data['acertos_post'], data['sus']), (4, 100.0))

    def test_guide_use_is_reported_and_restart_archives_session(self):
        text = practice.start('P9', 'DEVOPS-05')['conteudo']
        practice.record('P9', 'hint', 'DEVOPS-05', {'n': 3})
        practice.verify('P9', 'DEVOPS-05', text.replace('8000:8000', '8000:8080'))
        mission = practice.summary('P9')['missoes']['DEVOPS-05']
        self.assertTrue(mission['usou_passo_a_passo'])
        self.assertEqual(mission['dicas'], 0)
        practice.record('P9', 'consent', None, {'aceite': True})
        self.assertFalse(practice.summary('P9')['missoes']['DEVOPS-05']['iniciada'])
        self.assertEqual(len(list((practice.DATA / '_anteriores').iterdir())), 1)

    def test_invalid_ids_are_rejected(self):
        for args in (('../x', 'DEVOPS-03'), ('P1', 'DEVOPS-04'), ('p1', 'DEVOPS-03'), (None, 'DEVOPS-03')):
            with self.assertRaises(ValueError):
                practice.start(*args)

    def test_http_requires_json_and_local_origin(self):
        class Quiet(server.Handler):
            def log_message(self, *args): pass
        web = server.ThreadingHTTPServer(('127.0.0.1', 0), Quiet)
        threading.Thread(target=web.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{web.server_address[1]}/api/practice'
        body = json.dumps({'session': 'P9', 'task': 'DEVOPS-05', 'content': 'x'}).encode()
        try:
            for headers, code in (({'Content-Type': 'text/plain'}, 415),
                                  ({'Content-Type': 'application/json', 'Origin': 'https://exemplo.org'}, 403)):
                with self.assertRaises(urllib.error.HTTPError) as error:
                    urllib.request.urlopen(urllib.request.Request(url, data=body, headers=headers))
                self.assertEqual(error.exception.code, code)
            ok = urllib.request.urlopen(urllib.request.Request(url, data=body, headers={'Content-Type': 'application/json'}))
            self.assertFalse(json.loads(ok.read())['aprovado'])
        finally:
            web.shutdown(); web.server_close()

    def test_remote_origin_only_with_remote_mode(self):
        class Quiet(server.Handler):
            def log_message(self, *args): pass
        web = server.ThreadingHTTPServer(('127.0.0.1', 0), Quiet)
        threading.Thread(target=web.serve_forever, daemon=True).start()
        base = f'http://127.0.0.1:{web.server_address[1]}'
        body = json.dumps({'session': 'P9', 'kind': 'note', 'data': {}}).encode()

        def post(path, origin):
            request = urllib.request.Request(base + path, data=body, headers={'Content-Type': 'application/json', 'Origin': origin})
            try:
                return urllib.request.urlopen(request).status
            except urllib.error.HTTPError as error:
                error.close()
                return error.code
        tunnel = 'https://abc-8768.brs.devtunnels.ms'
        try:
            self.assertEqual(post('/api/session', tunnel), 403)
            server.REMOTE = True
            self.assertEqual(post('/api/session', tunnel), 200)
            self.assertEqual(post('/api/session', 'https://devtunnels.ms.exemplo.org'), 403)
            self.assertEqual(post('/api/delegations', tunnel), 403)
        finally:
            server.REMOTE = False
            web.shutdown(); web.server_close()


if __name__ == '__main__':
    unittest.main()
