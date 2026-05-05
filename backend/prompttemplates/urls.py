from django.urls import path

from . import views

urlpatterns = [
    path('', views.templates_collection, name='templates_collection'),
    path('<int:template_id>/', views.template_item, name='template_item'),
]
