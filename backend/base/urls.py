from django.contrib import admin
from django.urls import path
from .import views

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('get-csrf-token/', views.get_csrf_token, name='get_csrf_token'),
    path('products/', views.getProducts,name='products_list'),
    path('products/add/', views.createProduct,name='product_create'),
    path('products/upload/' ,views.uploadProductImage,name='product_upload'),
    path('products/remove/<int:id>/', views.deleteProductById,name='product_delete'),
    path('products/update/<int:id>/', views.updateProductById,name='product_update'),
    path('products/<int:id>/', views.getProduct,name='product_details'),
    path('orders/add/', views.addOrderItems,name='add_order'),
    path('orders/myOrders/<int:id>', views.getMyOrders,name='my_orders'),
    path('orders/', views.getOrders,name='orders'),
    path('orders/<int:id>/', views.getOrder,name='order'),
    path('orders/payment/<int:id>/', views.updateOrderPayment,name='order_payment'),
    path('orders/delivery/<int:id>/', views.updateOrderDelivery,name='order_Delivery'),
   
  
      
    
]
