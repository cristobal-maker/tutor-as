/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Category = 'Convivencia' | 'Hábitos de Estudio' | 'Orientación' | 'Bienestar Emocional' | 'Habilidades Sociales';

export interface Activity {
  id: string;
  title: string;
  objective: string;
  steps: string;
  reflection: string;
  adaptation: string;
  category: Category;
  timestamp: number;
}
