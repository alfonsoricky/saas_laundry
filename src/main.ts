import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as fs from 'fs';
import * as path from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('SaaS Laundry API')
    .setDescription('The API contract for SaaS Laundry Application')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  // Save Swagger JSON contract to root directory
  const swaggerPath = path.join(__dirname, '..', '..', 'swagger.json');
  fs.writeFileSync(swaggerPath, JSON.stringify(document, null, 2), 'utf8');
  console.log(`Swagger contract saved to: ${swaggerPath}`);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
