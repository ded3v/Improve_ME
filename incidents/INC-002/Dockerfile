FROM python:3.11-slim
WORKDIR /service
COPY service.py .
ENV PYTHONUNBUFFERED=1 APP_PORT=8080
EXPOSE 8080
USER 10001:10001
CMD ["python", "service.py"]
