from django.urls import path
from api import views

urlpatterns = [
    path('all_data/',views.all_dataList.as_view()),
    path('new_collections/',views.new_collectionsList.as_view()),
    path('popular_data/',views.popular_dataList.as_view()),
    path('Related_product/',views.Related_productList.as_view()),
    path('signup_data/',views.signup_dataList.as_view()),
    path('promocode_data/',views.promocode_dataList.as_view()),
    path('cart_data/',views.cart_dataList.as_view()),
    path('order_data/',views.orders_dataList.as_view()),
    path('data_accept/',views.data_accept),
    path('user_order/',views.user_order),
    path('send-offers/',views.send_offers),
    # path('user_cart_data_accept/',views.user_cart_data_accept),
]

