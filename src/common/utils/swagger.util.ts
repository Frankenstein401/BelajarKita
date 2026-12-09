import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, type OpenAPIObject, SwaggerModule } from '@nestjs/swagger';

/**
 * Membangun dokumen OpenAPI Swagger untuk aplikasi BelajarKita.
 */
export function createSwaggerDocument(app: INestApplication): OpenAPIObject {
  const config = new DocumentBuilder()
    .setTitle('Docs BelajarKita')
    .setDescription('The BelajarKita API Documentation')
    .setVersion('1.0')
    .addTag('KitaBelajar')
    .addBearerAuth()
    .build();

  return SwaggerModule.createDocument(app, config);
}
