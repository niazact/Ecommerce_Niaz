from django.urls import path
from . import views

urlpatterns = [
    # Customer URLs
    path('customers/', views.customer_list, name='customer-list'),
    path('customers/<int:pk>/', views.customer_detail, name='customer-detail'),
    
    # Salesman URLs
    path('salesmen/', views.salesman_list, name='salesman-list'),
    
    # Product URLs
    path('sproducts/', views.product_list, name='product-list'),
    path('sproducts/search/', views.product_search, name='product-search'),
    path('sproducts/<int:pk>/', views.product_detail, name='product-detail'),
    
    # Sales Order URLs
    path('sales-orders/', views.sales_order_list, name='sales-order-list'),
    path('sales-orders/<int:pk>/', views.sales_order_detail, name='sales-order-detail'),
]