import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from "redux-saga";
import authSlice from '../slice/authSlice';
import rootSaga from '../apis/rootSaga';
import userSlice from '../slice/userSlice';
import cartSlice from '../slice/cartSlice';
import orderSlice from '../slice/orderSlice';


const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: {
    auth: authSlice,
    user: userSlice,
    cart: cartSlice,
    order: orderSlice,
  },
  middleware: () => [sagaMiddleware],
});

sagaMiddleware.run(rootSaga);

export default store;
