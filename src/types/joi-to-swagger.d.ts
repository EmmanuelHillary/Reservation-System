declare module 'joi-to-swagger' {
  import { Schema } from 'joi';
  
  interface SwaggerResult {
    swagger: any;
    components: any;
  }

  function j2s(schema: Schema, options?: any): SwaggerResult;
  export default j2s;
}