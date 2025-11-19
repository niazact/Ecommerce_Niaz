from django.shortcuts import render,get_object_or_404
from django.http import JsonResponse
from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated ,IsAdminUser
from rest_framework.response import Response
from rest_framework import status
from .serializers import ProductSerializer ,OrderSerializer
from .models import Product,Order,OrderItem,ShippingAddress
from accounts.models import CustomUser as User 
from accounts.serializers import CustomUserSerializer 
from django.db import transaction,IntegrityError
from django.core.exceptions import ValidationError
from datetime import datetime 
from django.middleware.csrf import get_token
from django.http import HttpRequest
import logging
from .filters import ProductFilter
from rest_framework.pagination import PageNumberPagination

# Set up logging
logger = logging.getLogger(__name__)

# Create your views here.

@api_view(['GET'])
def get_csrf_token(request):
    return Response({'csrfToken': get_token(request)})

class ProductPagination(PageNumberPagination):
    page_size = 12
    page_size_query_param = 'page_size'
    max_page_size = 1000


@api_view(['GET'])
def getProducts(request):
    try:
        # Get queryset
        products = Product.objects.all()
        
        # Apply filtering
        product_filter = ProductFilter(request.GET, queryset=products)
        filtered_products = product_filter.qs
        
        # Apply pagination
        paginator = ProductPagination()
        paginated_products = paginator.paginate_queryset(filtered_products, request)
        
        # Serialize data
        serializer = ProductSerializer(paginated_products, many=True)
        
        # Build response with pagination info
        response_data = {
            'results': serializer.data,
            'pagination': {
                'count': paginator.page.paginator.count,
                'total_pages': paginator.page.paginator.num_pages,
                'current_page': paginator.page.number,
                'page_size': paginator.page_size,
                'has_next': paginator.page.has_next(),
                'has_previous': paginator.page.has_previous(),
            },
            'filters': {
                'available_filters': {
                    'inStock': 'boolean (true/false) - filter by stock availability',
                    'name': 'string - search in product names',
                    'category': 'string - filter by category slug',
                    'min_Price': 'number - minimum price',
                    'max_Price': 'number - maximum price',
                }
            }
        }
        
        return Response(response_data)
    
    except Exception as e:
        return Response(
            {'error': str(e)}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
    
    except Exception as e:
        print("Error in product_list:", str(e))
        return Response(
            {'error': str(e)}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )



@api_view(['GET'])
def getProduct(request,id=None):
    product=Product.objects.get(_id=id)
    serializer= ProductSerializer(product,many=False)

    return Response(serializer.data)


   
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getOrders(request):
    orders = Order.objects.all() 
    serializer= OrderSerializer(orders,many=True)
    return Response(serializer.data)


   
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getMyOrders(request,id):

    user = User.objects.get(pk=id)
    orders = user.order_set.all() 
    
    serializer= OrderSerializer(orders,many=True)
   # print(serializer.data)
    return Response(serializer.data)



@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getOrder(request,id=None):
    user=request.user 

    try:
        order=Order.objects.get(_id=id)
        if user.is_staff or order.user == user:
            serializer= OrderSerializer(order,many=False)
            return Response(serializer.data)
        else:

            message={'detail':'User is not authorized to view the order...'}
            return Response(message,status=status.HTTP_400_BAD_REQUEST)
    except:
            message={'detail':'Order does not exists...'}
            return Response(message,status=status.HTTP_400_BAD_REQUEST)

        
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def addOrderItems(request) :

    user=request.user 
    data=request.data 
    orderItems = data['orderItems']

    if (orderItems and len(orderItems)==0):
        message = {'detail': 'No Order Items'}
        return Response(message, status=status.HTTP_400_BAD_REQUEST)

    else:
        #1 create Order

        with transaction.atomic():
            order= Order.objects.create (
            user=user ,
            paymentMethod= data['paymentMethod'] ,
            shippingPrice=data['shippingPrice'] ,
            totalPrice= data['totalPrice']   )

        #2 Create Shipping Address
            shipping=ShippingAddress.objects.create(
            order=order,
            address=data['shippingAddress']['address'],
            city=data['shippingAddress']['city'],
            postalCode=data['shippingAddress']['postalcode'],
            country=data['shippingAddress']['country'] )
      
        #3 Create Order Items

            for  i in orderItems:
                product =Product.objects.get(_id= i['_id'])
                item = OrderItem.objects.create(
                product=product ,
                order=order,
                name = product.name,
                price=i['price'],
                image=product.image.url,
                qty=i['qty']   )
  
        #4 Update Product Stock
                product.countInStock -= i['qty']
                product.save() 

            serializer= OrderSerializer(order,many=False)
            return Response(serializer.data)
       

@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def updateOrderPayment(request,id=None,paymentMode=None):
    
    order=Order.objects.get(_id=id)
    order.isPaid =True 
    order.paidAt=datetime.now() 
    order.save()
    return Response('Payment Successfully Updated')


@api_view(['PATCH'])
@permission_classes([IsAdminUser])
def updateOrderDelivery(request,id=None):
    
    order=Order.objects.get(_id=id)
    order.isDelivered =True 
    order.deliveredAt=datetime.now() 
    order.save()
    return Response('Order Delivered Successfully')


'''
 Products

'''

@api_view(['DELETE'])
@permission_classes([IsAdminUser])
def deleteProductById(request,id):
    productForDeletion = get_object_or_404(Product,pk=id)

   # print('order for deletion :',productForDeletion) ;
    count = OrderItem.objects.filter(product=productForDeletion).count()
    print ('count ;',count)

    if count == 0 :
        productForDeletion.delete()
        return Response(   {"detail": ["Successfully Deleted.."]},
                                status=status.HTTP_204_NO_CONTENT
                            )
    else:
        return Response(   {"detail": ["Transactions Exists Cannot Delete.."]},
                                status=status.HTTP_400_BAD_REQUEST
                            )
  

@api_view(['PUT'])
@permission_classes([IsAuthenticated,IsAdminUser])
def updateProductById1(request,id):
    product = get_object_or_404(Product,pk=id)
   
    try:
            data = request.data
            product.name = data['name']
            product.description = data['description']
            product.price = data['price']
            product.countInStock = data['countInStock']
            product.brand = data['brand']
            product.category = data['category']
            product.full_clean()
            product.save()
           # print('data saved successfully')
            serializer = ProductSerializer(product, many=False)
            return Response(serializer.data)
    except ValidationError as ve:
        # Handle validation errors (e.g., invalid field values)
        print("Validation Error:", ve.error_list)
        message= {"detail": [ve.error_list]}
        return Response( message, status=status.HTTP_400_BAD_REQUEST  )
       
    except IntegrityError as ie:
        # Handle database integrity errors (e.g., unique constraint violations)
        print("Integrity Error:", str(ie))
    
        message= {"detail": [str(ie)]}
        return Response( message, status=status.HTTP_400_BAD_REQUEST  )
       
    except Exception as e:
        # Handle any other unexpected errors
        print("An unexpected error occurred:", str(e))
        message= {"detail": [str(e)]}
        return Response( message, status=status.HTTP_400_BAD_REQUEST  )

@api_view(['PATCH'])
@permission_classes([IsAdminUser])
def updateProductById(request,id):
    logger.debug(f"product_detail request type: {type(request)}")
    logger.debug(f"Request data: {request.data}")
    product = get_object_or_404(Product, pk=id)
    
    

    if request.method == 'GET':
        serializer = ProductSerializer(product, context={'request': request})
        return Response(serializer.data)

    elif request.method == 'PATCH':

         # Handle WSGIRequest fallback
        data = request.data if isinstance(request, HttpRequest) else getattr(request, 'POST', request.data)
        serializer = ProductSerializer(product, data=request.data, partial=True, context={'request': request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        product.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(['POST'])
@permission_classes([IsAdminUser])
def createProduct(request):
      
      data=request.data
      sUser= {'user':request.user.id}
      combine_data={**data,**sUser}
   
      serializer = ProductSerializer(data=combine_data ,context={'request': request})
      if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
      
      return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
 
        
@api_view(['POST'])
@permission_classes([IsAdminUser])
def uploadProductImage(request): 
    productId= request.data['productId']
    product=Product.objects.get(pk=productId)
    image=request.FILES.get['image']
    product.image=image
    product.save() 

    Response('Product Uploaded successfully...')


