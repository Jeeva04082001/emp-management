from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser
from .models import Employee
from .serializers import EmployeeSerializer
from django.shortcuts import get_object_or_404




class EmployeeApi(APIView):

    parser_classes = [MultiPartParser,FormParser]

    # GET → list or single
    def get(self, request, pk=None):
        if pk:
            employee = get_object_or_404(Employee, pk=pk)
            serializer = EmployeeSerializer(employee, context={"request": request})

            return Response(serializer.data)

        employees = Employee.objects.all().order_by("-id")
        serializer = EmployeeSerializer(employees, many=True,context={"request": request})

        data =[]

        for index, item in enumerate(serializer.data,start=1):
            item["sno"] = index
            data.append(item)

        return Response(data)

    # POST → create
    def post(self, request):
        print(request.data,'request.data')
        serializer = EmployeeSerializer(data=request.data,context={"request": request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # PUT → update
    def put(self, request, pk):
        employee = get_object_or_404(Employee, pk=pk)
        print(employee,'employee---update')
        serializer = EmployeeSerializer(employee, data=request.data,partial=True,context={"request": request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # DELETE → delete
    def delete(self, request, pk):
        employee = get_object_or_404(Employee, pk=pk)
        employee.delete()
        return Response(
            {"message": "Employee deleted successfully"},
            status=status.HTTP_204_NO_CONTENT
        )



