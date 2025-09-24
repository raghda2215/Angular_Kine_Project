export interface team {
  id: string;
  nom: string;
  specialite: string;
  photo: string;
  socials?: { link: string; icon: string }[];
  employee: Date;
}
