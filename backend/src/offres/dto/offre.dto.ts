import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsArray, ArrayNotEmpty, IsOptional, IsUrl } from 'class-validator';

export class OffreDto {
  @ApiProperty({ description: "Intitulé du poste" })
  @IsString()
  @IsNotEmpty()
  titre: string;

  @ApiProperty({ description: "Description complète du poste" })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ description: "Liste des responsabilités" })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  responsabilites: string[];

  @ApiProperty({ description: "Compétences et qualifications requises" })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  exigences: string[];

  @ApiProperty({ description: "Lieu du poste" })
  @IsString()
  @IsNotEmpty()
  lieu: string;

  @ApiProperty({ description: "Type de contrat" })
  @IsString()
  @IsNotEmpty()
  typeContrat: string;

  @ApiProperty({ description: "Fourchette salariale", required: false })
  @IsString()
  @IsOptional()
  fourchetteSalariale?: string;

  @ApiProperty({ description: "Avantages proposés", required: false })
  @IsArray()
  @IsOptional()
  @IsString({ each: true })
  avantages?: string[];

  @ApiProperty({ description: "Informations sur l’entreprise", required: false })
  @IsString()
  @IsOptional()
  informationsEntreprise?: string;

  @ApiProperty({ description: "Lien ou adresse email pour postuler", required: false })
  @IsString()
  @IsOptional()
  @IsUrl()
  lienCandidature?: string;
}
