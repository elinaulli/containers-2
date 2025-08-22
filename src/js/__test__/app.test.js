import ErrorRepository from "../app.js"; 

test('Check for a known error code', ()=> {
    const newError = new ErrorRepository();
   expect(newError.translate(1)).toBe('Ошибка 1');
});

test('Check for a unknown error code', ()=> {
    const newError = new ErrorRepository();
   expect(newError.translate(5)).toBe('Unknown error!');
});

