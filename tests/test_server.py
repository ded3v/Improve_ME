import importlib.util, pathlib, unittest, threading, urllib.request, urllib.error, json, os
from unittest.mock import patch
ROOT=pathlib.Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('local_server',ROOT/'integrations'/'server.py')
module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
class ServerTests(unittest.TestCase):
    def test_invalid_task_is_rejected_before_external_call(self):
        with self.assertRaises(ValueError):module.find_task('../secret')
    def test_explicit_permission_is_required(self):
        with self.assertRaises(ValueError):module.delegate({'task_id':'FRONT-01','confirm':False},'token')
    def test_issue_payload_contains_criteria(self):
        t={'id':'FRONT-01','titulo':'Exemplo','area':'Front-end','nivel':1,'demanda':'Testar','criterio_aceite':'HTTP 200','arquivos_de_pratica':['app.py']}
        item=module.make_issue(t)
        self.assertIn('HTTP 200',item['body']);self.assertIn('FRONT-01',item['title'])
    def test_duplicate_key_deterministic(self):
        self.assertEqual(module.digest_key('QA-02','A@EXAMPLE.COM'),module.digest_key('QA-02','a@example.com'))
class HTTPTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        class QuietHandler(module.Handler):
            def log_message(self,*args): pass
        cls.server=module.ThreadingHTTPServer(('127.0.0.1',0),QuietHandler)
        cls.thread=threading.Thread(target=cls.server.serve_forever,daemon=True)
        cls.thread.start()
        cls.base='http://127.0.0.1:'+str(cls.server.server_address[1])
    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown();cls.server.server_close();cls.thread.join()
    def test_all_game_resources_are_available_and_scripts_have_correct_mime(self):
        with urllib.request.urlopen(self.base+'/') as response:
            self.assertEqual(response.status,200)
            self.assertTrue(response.url.endswith('/game/'))
        for path in module.Handler.PUBLIC_PATHS:
            with self.subTest(path=path),urllib.request.urlopen(self.base+path) as response:
                self.assertEqual(response.status,200);self.assertTrue(response.read())
                self.assertEqual(response.headers['X-Content-Type-Options'],'nosniff')
                if path.endswith(('.js','.mjs')):self.assertIn('javascript',response.headers['Content-Type'])
    def test_private_files_and_directory_listings_are_not_served(self):
        for path in ('/integrations/server.py','/integrations/.env.example','/integrations/.dispatch_log.json','/.git/config','/training/','/game/assets/','/game/../integrations/server.py','/game/%2e%2e/integrations/server.py'):
            for method in ('GET','HEAD'):
                with self.subTest(path=path,method=method):
                    with self.assertRaises(urllib.error.HTTPError) as result:
                        urllib.request.urlopen(urllib.request.Request(self.base+path,method=method))
                    self.assertEqual(result.exception.code,404)
    def test_no_credentials_means_no_remote_action(self):
        with patch.dict(os.environ,{'IMPROVE_DEMO_KEY':'','IMPROVE_GITHUB_TOKEN':''}),patch.object(module,'post_issue') as remote:
            request=urllib.request.Request(self.base+'/api/delegations',data=b'{"task_id":"QA-01","confirm":true}',method='POST')
            with self.assertRaises(urllib.error.HTTPError) as result:urllib.request.urlopen(request)
            self.assertEqual(result.exception.code,403);remote.assert_not_called()
    def test_malformed_authorized_request_is_rejected(self):
        with patch.dict(os.environ,{'IMPROVE_DEMO_KEY':'local-test','IMPROVE_GITHUB_TOKEN':'test'}),patch.object(module,'post_issue') as remote:
            request=urllib.request.Request(self.base+'/api/delegations',data=b'[]',headers={'X-Improve-Demo-Key':'local-test'},method='POST')
            with self.assertRaises(urllib.error.HTTPError) as result:urllib.request.urlopen(request)
            self.assertEqual(result.exception.code,400);remote.assert_not_called()
if __name__=='__main__':unittest.main()
