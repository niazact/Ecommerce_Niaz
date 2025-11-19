from django.contrib import admin
from django.urls import path
from .import views

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
   
    path('users/login/', views.MyTokenObtainPairView.as_view(),name='token_obtain_pair'),
    path('users/register/', views.registerUser, name='register'),
    path('users/profile/', views.get_user_profile, name='user_profile'),
    path('users/profile/update/', views.UserProfileDetail.as_view(), name='update_profile'),
    path('users/profile/change-password/', views.ChangePasswordView.as_view(), name='change_password_profile'),
    path('users/profile/delete/', views.DeleteUserView.as_view(), name='delete_user_profile'),

    path('users/', views.getUsers, name='users_list'),
    path('users/<int:id>/', views.getUserById, name='user_details'),
    path('users/update/<int:id>/', views.updateUserById, name='update_user'),
    path('users/password/<int:id>/', views.changePasswordById, name='change_password_user'),
    path('users/delete/<int:id>/', views.deleteUserById, name='delete_user'),
    

    
]


# User profile endpoints
    