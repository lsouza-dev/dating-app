export type Member = {
  id: string
  dateOfBirth: string
  imageUrl?: string
  displayName: string
  created: string
  lastActive: string
  gender: string
  description?: string
  city: string
  country: string
}


export type EditableMember = {
  displayName:string,
  description?:string,
  city:string,
  country:string,
}

export class MemberParams {
  gender?:string;
  minAge =  18;
  maxAge =  100;
  pageNumber = 1;
  pageSize = 5;
  displayName?:string;
  city?:string;
  country?:string;
  orderBy: 'created' | 'lastActive' | 'displayName' | 'age' | 'city' | 'country'  = 'lastActive'
  orderDirection: "ASC" | "DESC" = "ASC"
}