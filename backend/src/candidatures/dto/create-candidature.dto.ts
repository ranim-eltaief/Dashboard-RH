import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCandidatureDto {
  @ApiProperty({ description: 'ID de l’offre liée' })
  @IsNotEmpty()
  @IsString()
  offreId: string;

  @ApiProperty({ description: 'ID de l’utilisateur (candidat)' })
  @IsNotEmpty()
  @IsString()
  userId: string;

  @ApiProperty({ description: 'Lien du CV', required: false })
  @IsOptional()
  @IsString()
  cv?: string;

  @ApiProperty({ description: 'Lettre de motivation', required: false })
  @IsOptional()
  @IsString()
  lettreMotivation?: string;
}
