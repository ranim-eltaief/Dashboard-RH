import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema()
export class User extends Document {
  @Prop({ required: true })
  fullName: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop()
  phone?: string;  //Champ phone est optionnel (note le ?). Il n’a pas de validation spécifique ici.

  @Prop({ default: 'candidat' })
  role: string;

  @Prop({ default: false })
  isActive: boolean;

}

export const UserSchema = SchemaFactory.createForClass(User); 
//Génère un schéma Mongoose à partir de la classe User.
//Cela sera utilisé dans le module pour définir le modèle MongoDB.

