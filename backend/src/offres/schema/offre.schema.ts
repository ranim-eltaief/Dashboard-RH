import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type OffreDocument = Offre & Document;

@Schema()
export class Offre {
  @Prop({ required: true })
  titre: string;

  @Prop({ required: true })
  description: string;

  @Prop({ type: [String], required: true })
  responsabilites: string[];

  @Prop({ type: [String], required: true })
  exigences: string[];

  @Prop({ required: true })
  lieu: string;

  @Prop({ required: true })
  typeContrat: string;

  @Prop()
  fourchetteSalariale?: string;

  @Prop({ type: [String] })
  avantages?: string[];

  @Prop()
  informationsEntreprise?: string;

  @Prop()
  lienCandidature?: string;
}

export const OffreSchema = SchemaFactory.createForClass(Offre);

