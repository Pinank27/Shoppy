from django.contrib import admin
from .models import all_data
from .models import new_collections
from .models import popular_data
from .models import Related_product
from .models import signup_data
from .models import promocode_data
from .models import cart_data
from .models import orders_data
# Register your models here.

@admin.register(all_data)
class all_dataAdmin(admin.ModelAdmin):
    list_display=['id','name','category','image','new_price','old_price']

@admin.register(new_collections)
class new_collectionsAdmin(admin.ModelAdmin):
    list_display=['id','p_no','name','category','image','new_price','old_price']

@admin.register(popular_data)
class popular_dataAdmin(admin.ModelAdmin):
    list_display=['id','name','category','image','new_price','old_price']
    
@admin.register(Related_product)
class Related_productAdmin(admin.ModelAdmin):
    list_display=['id','P_NO','name','category','image','new_price','old_price']
    
@admin.register(signup_data)
class signup_dataAdmin(admin.ModelAdmin):
    list_display=['id','username','email','password']

@admin.register(promocode_data)
class promocode_dataAdmin(admin.ModelAdmin):
    list_display=['id','promocode','Discount']

@admin.register(cart_data)
class cart_dataAdmin(admin.ModelAdmin):
    list_display=['id','cart_quantity_data','user_size_data','email','user_image']

@admin.register(orders_data)
class orders_dataAdmin(admin.ModelAdmin):
    list_display=['id','name','price','quantity','total','email','size']
    
# class orders_dataAdmin(orders_data):
#     list_display = ('name', 'price', 'quantity', 'size', 'total', 'email')
#     search_fields = ('name', 'email')
#     list_filter = ('size',)