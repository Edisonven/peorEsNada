export class Post {
  constructor(
    public id: number = 0,
    public titulo: string,
    public imagen: string = "",
    public descripcion: string = "",
    public fecha: string = new Date().toISOString() 
  ) {}
}