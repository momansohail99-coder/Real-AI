from django.urls import path

from . import views

urlpatterns = [
    path('', views.send_message, name='chat_send'),
    path('threads/', views.list_threads, name='chat_threads'),
    path('threads/<uuid:thread_id>/', views.thread_detail, name='chat_thread_detail'),
]
