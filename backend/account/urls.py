from django.urls import path

from . import views

urlpatterns = [
    path('register/', views.register, name='register'),
    path('login/', views.login, name='login'),
    path('me/', views.me, name='me'),
    path('dashboard/overview/', views.dashboard_overview, name='dashboard_overview'),
    path('billing/checkout/', views.billing_checkout, name='billing_checkout'),
]
