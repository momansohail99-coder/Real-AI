from django.urls import path

from . import views

urlpatterns = [
    path('', views.documents_collection, name='documents_collection'),
    path('<int:document_id>/', views.document_item, name='document_item'),
]
