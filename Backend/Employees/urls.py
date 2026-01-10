from django.urls import path
from .views import EmployeeApi

urlpatterns = [
    path("employees", EmployeeApi.as_view(), name="employees"),
    path("employees/<int:pk>/", EmployeeApi.as_view()),
]
