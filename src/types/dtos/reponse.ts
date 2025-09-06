export class MedusaResponseDTO<T> {
  data: T | null;
  error: any | null;
  metadata: any | null;

  constructor(data: T | null, error: any | null, metadata: any | null) {
    this.data = data;
    this.error = error;
    this.metadata = metadata;
  }
}
