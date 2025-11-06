const Joi = require("joi");

const userValidator = Joi.object({
    username: Joi.string().lowercase().required().messages({
        "string.base": "Username type string bo'lishi kerak",
        "string.empty": "Username bo'sh bo'lishi mumkin emas",
        "any.required": "Username kiritish majburiy"
    }),
    first_name: Joi.string().min(3).required().messages({
        "string.base": "Firstname type string bo'lishi kerak",
        "string.empty": "Firstname bo'sh bo'lishi mumkin emas",
        "any.required": "Firstname kiritish majburiy"
    }),
    last_name: Joi.string().min(3).required().messages({
        "string.base": "Lastname type string bo'lishi kerak",
        "string.empty": "Lastname bo'sh bo'lishi mumkin emas",
        "any.required": "Lastname kiritish majburiy"
    }),
    age: Joi.number().integer().required().messages({
        "number.base": "Age ga raqam kiritishingiz kerak",
        "number.empty": "Age bo'sh",
        "any.required": "Age kiritish majburiy"
    }),
    email: Joi.string().email().lowercase().required().messages({
        "string.base": "Email type string bo'lishi kerak",
        "string.empty": "Email bo'sh bo'lishi mumkin emas",
        "any.required": "Email kiritish majburiy",
        "string.email": "Email xato Masalan: example@gmail.com"
    }),
    gender: Joi.string().valid("male", "female").lowercase().required().messages({
        "string.base": "Gender type string bo'lishi kerak",
        "string.empty": "Gender bo'sh bo'lishi mumkin emas",
        "any.required": "Gender kiritish majburiy",
        "any.only": "Bunday gender mavjud emas"
    }),
    password: Joi.string().alphanum().min(3).max(15).required().messages({
        "string.base": "Password type string bo'lishi kerak",
        "string.empty": "Password bo'sh bo'lishi mumkin emas",
        "any.required": "Password kiritish majburiy",
        "string.min": "Password kamida 3 ta harf yoki raqamdan iborat bo'lishi kerak",
        "string.max": "Password ko'pi bilan 15 ta belgidan tashkil topishi kerak"
    })
});

module.exports = userValidator;