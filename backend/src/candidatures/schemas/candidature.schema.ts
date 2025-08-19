import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CandidatureDocument = Candidature & Document;

@Schema({ timestamps: true })
export class Candidature {
  @Prop({ required: true })
  offreId: string;

  @Prop({ required: true })
  userId: string;

  @Prop()
  cv?: string;

  @Prop()
  lettreMotivation?: string;

  @Prop({ default: 'en attente' })
  statut: string; // en attente | acceptée | rejetée

 

}

export const CandidatureSchema = SchemaFactory.createForClass(Candidature);
