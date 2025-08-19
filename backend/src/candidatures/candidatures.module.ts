import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CandidaturesController } from './candidatures.controller';
import { CandidaturesService } from './candidatures.service';
import { Candidature, CandidatureSchema } from './schemas/candidature.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Candidature.name, schema: CandidatureSchema }]),
  ],
  controllers: [CandidaturesController],
  providers: [CandidaturesService],
})
export class CandidaturesModule {}

