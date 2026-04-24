from django.db import models

# Create your models here.
class all_data(models.Model):
    name=models.CharField(max_length=200)
    category=models.CharField(max_length=20)
    image=models.ImageField(upload_to='all_image/')
    new_price=models.FloatField()
    old_price=models.FloatField()
    
class new_collections(models.Model):
    p_no=models.IntegerField()
    name=models.CharField(max_length=200)
    category=models.CharField(max_length=20)
    image=models.ImageField(upload_to='image_new_collections/')
    new_price=models.FloatField()
    old_price=models.FloatField()

class popular_data(models.Model):
    name=models.CharField(max_length=200)
    category=models.CharField(max_length=20)
    image=models.ImageField(upload_to='images_popular_data/')
    new_price=models.FloatField()
    old_price=models.FloatField()

class Related_product(models.Model):
    P_NO=models.IntegerField()
    name=models.CharField(max_length=200)
    category=models.CharField(max_length=20)
    image=models.ImageField(upload_to='image_Related_product/')
    new_price=models.FloatField()
    old_price=models.FloatField()

class signup_data(models.Model):
    username=models.CharField(max_length=100)
    email=models.CharField(max_length=100)
    password=models.CharField(max_length=100)
    
class promocode_data(models.Model):
    promocode=models.CharField(max_length=20)
    Discount=models.FloatField()
    
class cart_data(models.Model):
    cart_quantity_data=models.JSONField(default=dict)
    user_size_data=models.JSONField(default=dict)
    email=models.CharField(max_length=20)
    user_image=models.ImageField()
    
class orders_data(models.Model):
    # image = models.URLField()
    size=models.CharField(max_length=20,default='NA')
    name = models.CharField(max_length=255 ,default='NA')
    price = models.FloatField(default=0.0)
    quantity = models.IntegerField(default=0)
    total = models.FloatField(default=0.0)
    email=models.CharField(max_length=20,default='null')
    
    