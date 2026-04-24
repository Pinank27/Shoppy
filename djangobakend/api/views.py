import json
import base64
from django.core.files.base import ContentFile
from django.views.decorators.csrf import csrf_exempt
from django.core.mail import send_mail
from django.http import JsonResponse
from django.http import HttpResponse

# from djangobakend.djangobakend import settings
from .models import all_data
from .models import new_collections
from .models import popular_data
from .models import Related_product
from .models import signup_data
from .models import cart_data
from .models import promocode_data
from .models import orders_data
from .serializers import all_dataSerializers
from .serializers import new_collectionsSerializers
from .serializers import popular_dataSerializers
from .serializers import Related_productSerializers
from .serializers import signup_dataSerializers
from .serializers import promocode_dataSerializers
from .serializers import cart_dataSerializers
from .serializers import orders_dataSerializers
from rest_framework.generics import ListAPIView
    
# Create your views here.
class all_dataList(ListAPIView):
    queryset=all_data.objects.all()
    serializer_class=all_dataSerializers
     
class new_collectionsList(ListAPIView):
    queryset=new_collections.objects.all()
    serializer_class=new_collectionsSerializers
    
class popular_dataList(ListAPIView):
    queryset=popular_data.objects.all()
    serializer_class=popular_dataSerializers
    
class Related_productList(ListAPIView):
    queryset=Related_product.objects.all()
    serializer_class=Related_productSerializers
    
class signup_dataList(ListAPIView):
    queryset=signup_data.objects.all()
    serializer_class=signup_dataSerializers

class promocode_dataList(ListAPIView):
    queryset=promocode_data.objects.all()
    serializer_class=promocode_dataSerializers

class cart_dataList(ListAPIView):
    queryset=cart_data.objects.all()
    serializer_class=cart_dataSerializers

class orders_dataList(ListAPIView):
    queryset=orders_data.objects.all()
    serializer_class=orders_dataSerializers
    


def data_accept(Request):
    if Request.method == 'POST':
        data=json.loads(Request.body)
        xyz=signup_data(username=data['sign_up_username'],email=data['sign_up_email'],password=data['sign_up_password'])
        xyz.save()
        return HttpResponse('<h1>Data is saved..</h1>')
    else:
        return HttpResponse('<h1>Data is saved..</h1>')


def user_order(Request):
    if Request.method == 'POST':
        data=json.loads(Request.body)
        xyz = orders_data(
                            name=data['name'],
                            price=data['price'],
                            size=data['size'],
                            quantity=data['quantity'],
                            total=data['total'],
                            email=data['email']
                            )
        xyz.save()
        # print(f"Data type: {type(data)}")
        # print(f"Data content: {data}")
        
        return HttpResponse('<h1>Data is saved..</h1>')
    else:
        return HttpResponse('<h1>Data is saved..</h1>')

    if Request.method == 'POST':
        data = json.loads(Request.body)

        # Access dictionary values correctly
        xyz = orders_data(
            image=data['image'], 
            name=data['name'], 
            price=data['price'], 
            size=data['size'], 
            quantity=data['quantity'], 
            total=data['total'], 
            email=data['email']
        )
        
        xyz.save()
        return HttpResponse('<h1>Data is saved..</h1>')
    else:
        return HttpResponse('<h1>Invalid request method.</h1>')

@csrf_exempt  # Exempt from CSRF verification for demonstration purposes
def user_order(request):
    if request.method == 'POST':
        try:
            # Load the JSON data from the request body
            data = json.loads(request.body)

            # Ensure data is a list
            if not isinstance(data, list):
                return JsonResponse({'error': 'Expected a list of orders'}, status=400)

            # Iterate over the list of dictionaries
            for item in data:
                # Ensure each item is a dictionary and contains the required keys
                if not isinstance(item, dict):
                    return JsonResponse({'error': 'Invalid order format'}, status=400)
                
                required_keys = ['name', 'price', 'quantity', 'size', 'total', 'email']
                if not all(key in item for key in required_keys):
                    return JsonResponse({'error': 'Missing required order fields'}, status=400)
                
                # Create and save each order entry
                orders_data.objects.create(
                    name=item['name'],
                    price=item['price'],
                    quantity=item['quantity'],
                    size=item['size'],
                    total=item['total'],
                    email=item['email']
                )
            
            return HttpResponse('<h1>Data is saved..</h1>')
        
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Invalid JSON'}, status=400)

    return HttpResponse('<h1>Invalid request method</h1>', status=405)


# def user_cart_data_accept(request):
#     if request.method == 'POST':
#         data = json.loads(request.body)

#         # Decode the base64 image data
#         user_image_data = data['user_image']
#         format, imgstr = user_image_data.split(';base64,') 
#         ext = format.split('/')[-1]  # Get the image extension
#         img_name = f"user_image.{ext}"  # You can customize the image name here

#         # Create a Django file object
#         user_image = ContentFile(base64.b64decode(imgstr), name=img_name)

#         # Create an instance of the model
#         xyz = cart_data(
#             cart_quantity_data=data['user_cart'],
#             user_size_data=data['user_size'],
#             email=data['user_email'],
#             user_image=user_image
#         )
#         xyz.save()

#         return HttpResponse('<h1>Data is saved..</h1>')
#     else:
#         return HttpResponse('<h1>Invalid request method</h1>')



 
def send_offers(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            email = data['email']
            # print(email)  # Debugging output

            if email:
                print(email)
                subject = 'Exclusive Offers Just for You!'
                message = (
                    'Thank you for subscribing! Here are some exclusive offers just for you:\n\n'
                    '- Offer 1: 50% off on your next purchase\n'
                    '- Offer 2: Buy one, get one free\n'
                    '- Offer 3: Free shipping on orders over $50\n\n'
                    'Happy Shopping!'
                )
                from_email = 'virajkachchhi165@gmail.com',
                recipient_list = [email]

                send_mail(subject, message, from_email, recipient_list)

                return JsonResponse({'status': 'success', 'message': 'Email sent successfully!'})
            else:
                return JsonResponse({'status': 'error', 'message': 'Invalid email'}, status=400)

        except Exception as e:
            print(e)  # Log the exception
            return JsonResponse({'status': 'error', 'message': 'Something went wrong'}, status=500)

    return JsonResponse({'status': 'error', 'message': 'Invalid request'}, status=400)



