from django.db import models
from django.contrib.auth.models import AbstractUser,AbstractBaseUser, PermissionsMixin, BaseUserManager
from django.utils.translation import gettext_lazy as _

'''
class CustomUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError(_('The Email field must be set'))
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        return self.create_user(email, password, **extra_fields)

class CustomUser(AbstractBaseUser, PermissionsMixin):
    email = models.EmailField(_('email address'), unique=True)
    first_name = models.CharField(_('first name'), max_length=30, blank=True)
    last_name = models.CharField(_('last name'), max_length=30, blank=True)
    photo = models.ImageField(_('profile photo'), upload_to='photos/', null=True, blank=True)
    is_active = models.BooleanField(_('active'), default=False)  # For email activation
    is_staff = models.BooleanField(_('staff status'), default=False)

    objects = CustomUserManager()

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['first_name', 'last_name']

    class Meta:
        verbose_name = _('user')
        verbose_name_plural = _('users')

    def __str__(self):
        return self.email
    
    '''
class CustomUser(AbstractUser):
    email = models.EmailField(_('email address'), unique=True)
    username = models.CharField(_('UserName'), max_length=100, blank=True)
    phone = models.CharField(_('Phone No'), max_length=20, blank=True)
    address = models.CharField(_('Address'), max_length=100, blank=True)
    zipcode= models.CharField(_('Postal Code'), max_length=20, blank=True)
    city = models.CharField(_('City'), max_length=100, blank=True)
    country = models.CharField(_('Country'), max_length=50, blank=True)
    date_of_birth =models.DateField(_('Date of Birth'),blank=True)
   # photo = models.ImageField(_('profile photo'), upload_to='users/', null=True, blank=True)

    photo=models.ImageField(null=True, blank=True,default='/sample.jpg',upload_to='users/' )

    is_active = models.BooleanField(_('active'), default=True)  # For email activation
    is_staff = models.BooleanField(_('staff status'), default=False)
    created_at= models.DateTimeField(auto_now_add=True)
    updated_at= models.DateTimeField(auto_now=True)
   
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    class Meta:
        verbose_name = _('user')
        verbose_name_plural = _('users')

    def __str__(self):
        return self.email