from django.urls import path

from . import views

urlpatterns = [
    path('', views.profile_settings, name='profile_settings'),
    path('update/', views.update_profile_settings, name='update_profile_settings'),
]
