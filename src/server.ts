import express from 'express'
import colors from 'colors'
import cors, {type CorsOptions} from 'cors'
import morgan from 'morgan'
import router from './router'
import db from './config/db'

// Conectar a Base de datos

async function connectDB() {
    try {

        await db.authenticate()
        db.sync()
        console.log(colors.magenta('Conexion exitosa'))
        
    } catch (error) {
        console.log(colors.red.bold('Hubo un error al conectar a la bd'))
    }
}
connectDB()

//Instancia de express
const server = express()

//permitir conexiones
const  corsOptions: CorsOptions = {
  origin: function(origin, callback) {
     if(origin === process.env.FRONTEND_URL){
       callback(null, true)
     }else{
         callback(new Error('Error de cors'))
     }
  }
}
server.use(cors(corsOptions))


//Leer datos de formularios
server.use(express.json())

server.use(morgan('dev'))

server.use('/api/products', router)


export default server