from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("menu", "0005_menucomment_menureaction"),
    ]

    operations = [
        migrations.AddField(
            model_name="menu",
            name="image_2",
            field=models.ImageField(
                blank=True,
                null=True,
                upload_to="menu_images/",
                verbose_name="2-rasm",
            ),
        ),
        migrations.AddField(
            model_name="menu",
            name="image_3",
            field=models.ImageField(
                blank=True,
                null=True,
                upload_to="menu_images/",
                verbose_name="3-rasm",
            ),
        ),
        migrations.AlterField(
            model_name="menu",
            name="image",
            field=models.ImageField(
                blank=True,
                null=True,
                upload_to="menu_images/",
                verbose_name="Asosiy rasm",
            ),
        ),
    ]
