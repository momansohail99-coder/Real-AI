from django.urls import path

from . import views

urlpatterns = [
    path('', views.list_tools, name='list_tools'),
    path('executions/', views.list_executions, name='list_executions'),
    path('run/', views.run_tool, name='run_tool'),
]
