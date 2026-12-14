import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): object {
    return {
      "success": true,
      "message": "Secure Orders API is running",
      "version": "1.0.0"
    }
  }

  getProduct(): object {
    return {
      "id": 1,
      "name": "MacBook Pro",
      "price": 150000,
      "stock": 10,
      "isAvailable": true
    }
  }

}
