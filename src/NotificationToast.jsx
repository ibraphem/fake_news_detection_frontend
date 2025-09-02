import { toast } from 'react-toastify';


const toastparams = {
  position: 'top-right',
  autoClose: 5000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
  theme: 'colored',
};


export const successToast = (msg) => {
  toast.success(msg, toastparams);
};



export const errorToast = (msg) => {
  toast.error(msg, toastparams);
};
