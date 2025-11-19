from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.db.models import Q
import json
from .models import Customer, Salesman, Product, SalesOrder, SalesOrderItem
from .serializers import (
    CustomerSerializer, SalesmanSerializer, ProductSerializer,
    SalesOrderSerializer, SalesOrderCreateSerializer, SalesOrderItemSerializer
)
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response



# Customer Views
@api_view(['GET', 'POST'])
def customer_list(request):
    if request.method == 'GET':
        customers = Customer.objects.all()
        search = request.GET.get('search', '')
        if search:
            customers = customers.filter(
                Q(code__icontains=search) | 
                Q(name__icontains=search) |
                Q(email__icontains=search)
            )
        serializer = CustomerSerializer(customers, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = CustomerSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def customer_detail(request, pk):
    try:
        customer = Customer.objects.get(pk=pk)
    except Customer.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = CustomerSerializer(customer)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = CustomerSerializer(customer, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        customer.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# Salesman Views
@api_view(['GET'])
def salesman_list(request):
    salesmen = Salesman.objects.all()
    serializer = SalesmanSerializer(salesmen, many=True)
    return Response(serializer.data)

# Product Views
@api_view(['GET', 'POST'])
def product_list(request):
    if request.method == 'GET':
        products = Product.objects.filter(is_active=True)
        search = request.GET.get('search', '')
        if search:
            products = products.filter(
                Q(code__icontains=search) | 
                Q(name__icontains=search) |
                Q(description__icontains=search)
            )[:50]  # Limit for performance
        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = ProductSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def product_search(request):
    query = request.GET.get('q', '')
    if len(query) < 2:
        return Response([])
    
    products = Product.objects.filter(
        Q(is_active=True) &
        (Q(code__icontains=query) | Q(name__icontains=query) | Q(description__icontains=query))
    )[:50]
    
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def product_detail(request, pk):
    try:
        product = Product.objects.get(pk=pk)
    except Product.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    serializer = ProductSerializer(product)
    return Response(serializer.data)

# Sales Order Views
@api_view(['GET', 'POST'])
def sales_order_list(request):
    if request.method == 'GET':
        orders = SalesOrder.objects.all().order_by('-order_date')
        
        # Filtering
        status_filter = request.GET.get('status')
        customer_filter = request.GET.get('customer')
        salesman_filter = request.GET.get('salesman')
        
        if status_filter:
            orders = orders.filter(status=status_filter)
        if customer_filter:
            orders = orders.filter(customer_id=customer_filter)
        if salesman_filter:
            orders = orders.filter(salesman_id=salesman_filter)
            
        serializer = SalesOrderSerializer(orders, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = SalesOrderCreateSerializer(data=request.data)
        print('serialiser :',serializer)
        if serializer.is_valid():
            order = serializer.save()
            response_serializer = SalesOrderSerializer(order)
            return Response(response_serializer.data, status=status.HTTP_201_CREATED)
        print(serializer.errors)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def sales_order_detail(request, pk):
    try:
        order = SalesOrder.objects.get(pk=pk)
    except SalesOrder.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = SalesOrderSerializer(order)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = SalesOrderCreateSerializer(order, data=request.data)
        if serializer.is_valid():
            updated_order = serializer.save()
            response_serializer = SalesOrderSerializer(updated_order)
            return Response(response_serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        order.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)