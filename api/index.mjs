import {handle} from '../server.mjs';

export default function apiHandler(request,response){
  return handle(request,response);
}
