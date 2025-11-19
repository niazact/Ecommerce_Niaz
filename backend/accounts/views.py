from django.shortcuts import render,get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework import generics, permissions, status
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from .models import CustomUser as User
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView
from django.contrib.auth.hashers import make_password
from django.contrib.auth import update_session_auth_hash
from rest_framework import status
from .serializers import UserSerializer, UserSerializerWithToken,ChangePasswordSerializer,CustomUserSerializer,UpdateUserSerializer


class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)

        serializer = UserSerializerWithToken(self.user).data
        for k, v in serializer.items():
            data[k] = v

        return data


class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer


@api_view(['POST'])
def registerUser(request):
    data = request.data
    print('request.data',data)
    try:
        user = User.objects.create(
            username=data['username'],
            email=data['email'],
            password=make_password(data['password'])
        )

        serializer = UserSerializerWithToken(user, many=False)
        return Response(serializer.data)
    except:
        message = {'detail': 'User with this email already exists'}
        return Response(message, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def updateUserProfile(request):
    user = request.user
   

    data = request.data
    user.username = data['username']
    user.email = data['email']

    if data['password'] != '':
        user.password = make_password(data['password'])

    user.save()

    serializer = UserSerializerWithToken(user, many=False)

    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getUserProfile(request):
    user = request.user
    serializer = UserSerializer(user, many=False)
    return Response(serializer.data)


@api_view(['GET'])
#@permission_classes([IsAdminUser])
def getUsers(request):
    users = User.objects.all()
    serializer = CustomUserSerializer(users, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAdminUser])
def getUserById(request, id):
    user = get_object_or_404(User,pk=id)
    serializer = CustomUserSerializer(user, many=False)
    return Response(serializer.data)


@api_view(['DELETE'])
@permission_classes([IsAdminUser])
def deleteUserById(request,id):
    userForDeletion = get_object_or_404(User,pk=id)
    userForDeletion.delete()
    return Response('User was deleted')

'''
new_email = data['email']
            if new_email and User.objects.filter(email=new_email).exclude(id=user.id).exists():
                    return Response(
                                {"email": ["A user with this email already exists."]},
                                status=status.HTTP_400_BAD_REQUEST
                            )
'''


@api_view(['PATCH'])
@permission_classes([IsAdminUser])
def updateUserById(request,id):
    user = get_object_or_404(User,pk=id)
   
    try:
            data = request.data
            user.username = data['username']
            user.phone = data['phone']
            user.address= data['address']
            user.city = data['city']
            user.country = data['country']
            user.zipcode = data['zipcode']
            user.date_of_birth=data['date_of_birth']
            user.is_staff=data['is_staff']
            user.save()
           # print('data saved successfully')
            serializer = CustomUserSerializer(user, many=False)
            return Response(serializer.data)
    except:
        serializer = CustomUserSerializer(user,request.data,partial=True,many=False)
        if serializer.is_valid():
            print('')
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
@permission_classes([IsAdminUser])
def changePasswordById(request,id):

    print('in change password by id',id)
    
    user = get_object_or_404(User,pk=id)
    serializer = ChangePasswordSerializer(data=request.data)
    if serializer.is_valid():
            # Check old password
            if not user.check_password(serializer.validated_data['old_password']):
                return Response(
                    {"old_password": ["Wrong password."]}, 
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            # Set new password
            user.set_password(serializer.validated_data['new_password'])
            user.save()
            
            # Update session auth hash to keep user logged in
            update_session_auth_hash(request, user)
            
            return Response({"message": "Password updated successfully"})
        
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_profile(request):
    serializer = CustomUserSerializer(request.user)
    return Response(serializer.data)


class UserProfileDetail(generics.RetrieveUpdateAPIView):
    serializer_class = CustomUserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user

    def update(self, request, *args, **kwargs):
        user = self.get_object()
        serializer = UpdateUserSerializer(user, data=request.data, partial=True)
        
        if serializer.is_valid():
            # Check if email is being changed and if it's already taken
            new_email = serializer.validated_data.get('email')
            if new_email and new_email != user.email:
                if User.objects.filter(email=new_email).exclude(id=user.id).exists():
                    return Response(
                        {"email": ["A user with this email already exists."]},
                        status=status.HTTP_400_BAD_REQUEST
                    )
            
            serializer.save()
            return Response(CustomUserSerializer(user).data)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ChangePasswordView(generics.UpdateAPIView):
    serializer_class = ChangePasswordSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user

    def update(self, request, *args, **kwargs):
        user = self.get_object()
        serializer = self.get_serializer(data=request.data)
        
        if serializer.is_valid():
            # Check old password
            if not user.check_password(serializer.validated_data['old_password']):
                return Response(
                    {"old_password": ["Wrong password."]}, 
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            # Set new password
            user.set_password(serializer.validated_data['new_password'])
            user.save()
            
            # Update session auth hash to keep user logged in
            update_session_auth_hash(request, user)
            
            return Response({"message": "Password updated successfully"})
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class DeleteUserView(generics.DestroyAPIView):
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user

    def destroy(self, request, *args, **kwargs):
        user = self.get_object()
        
        # You might want to add additional checks here
        # For example, check if user has active orders, etc.
        
        user.delete()
        return Response(
            {"message": "User account deleted successfully"}, 
            status=status.HTTP_204_NO_CONTENT
        )


