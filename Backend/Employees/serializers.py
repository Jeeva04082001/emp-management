from rest_framework import serializers
from .models import Employee

class EmployeeSerializer(serializers.ModelSerializer):
    photo = serializers.ImageField(required=False, allow_null=True)
    resume = serializers.FileField(required=False, allow_null=True)
    id_proof = serializers.FileField(required=False, allow_null=True)

    class Meta:
        model = Employee
        fields = "__all__"

    def to_representation(self, instance):
        data = super().to_representation(instance)
        request = self.context.get("request")

        if request:
            if instance.photo:
                data["photo"] = request.build_absolute_uri(instance.photo.url)
            if instance.resume:
                data["resume"] = request.build_absolute_uri(instance.resume.url)
            if instance.id_proof:
                data["id_proof"] = request.build_absolute_uri(instance.id_proof.url)

        return data
