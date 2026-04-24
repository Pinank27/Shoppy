from rest_framework import serializers
from .models import all_data
from .models import new_collections
from .models import popular_data
from .models import Related_product
from .models import signup_data
from .models import promocode_data
from .models import cart_data
from .models import orders_data


class all_dataSerializers(serializers.ModelSerializer):
    class Meta:
        model=all_data
        fields=['id','name','category','image','new_price','old_price']

class new_collectionsSerializers(serializers.ModelSerializer):
    class Meta:
        model=new_collections
        fields=['id','p_no','name','category','image','new_price','old_price']
        
class popular_dataSerializers(serializers.ModelSerializer):
    class Meta:
        model=popular_data
        fields=['id','name','category','image','new_price','old_price']

class Related_productSerializers(serializers.ModelSerializer):
    class Meta:
        model=Related_product
        fields=['id','P_NO','name','category','image','new_price','old_price']
        
class signup_dataSerializers(serializers.ModelSerializer):
    class Meta:
        model=signup_data
        fields=['id','username','email','password']

class promocode_dataSerializers(serializers.ModelSerializer):
    class Meta:
        model=promocode_data
        fields=['id','promocode','Discount']
        
class cart_dataSerializers(serializers.ModelSerializer):
    class Meta:
        model=cart_data
        fields=['id','cart_quantity_data','user_size_data','email','user_image']
        
class orders_dataSerializers(serializers.ModelSerializer):
    class Meta:
        model=orders_data
        fields=['name','price','quantity','total','email','size']