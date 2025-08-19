import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdateCandidatureDto {
  @ApiProperty({ description: 'Nouveau statut (en attente, acceptée, rejetée)', required: false })
  @IsOptional()
  @IsString()
  statut?: string;
}
