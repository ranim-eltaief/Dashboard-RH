import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //  Activer CORS après la création de l'app
  app.enableCors({
    origin: 'http://localhost:5173', // URL du frontend (Vite)
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  //  Configuration Swagger
  const config = new DocumentBuilder()
    .setTitle('JobGate RH Dashboard API')
    .setDescription('API documentation for offers and candidates management')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();