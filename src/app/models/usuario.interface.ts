/**
 * Interfaz que define la estructura de un Usuario
 * Basada en la respuesta de JSONPlaceholder API
 */
export interface Usuario {
  id?: number; // Opcional porque al crear un usuario nuevo no tiene ID
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address?: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  company?: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}
