import * as Joi from 'joi';
import 'dotenv/config'

interface EnvVars {
    PORT: number;
    DATABASE_URL: string;
}

const envVarsSchema = Joi.object<EnvVars>({
    PORT: Joi.number().required(),
    DATABASE_URL: Joi.string().required(),
});

const { error, value: envVars } = envVarsSchema.validate(process.env, {
    allowUnknown: true,
});

if ( error ) 
    throw new Error(`Invalid environment variables: ${error.message}`);

export const envs = {
    port: envVars.PORT,
    databaseUrl: envVars.DATABASE_URL
}