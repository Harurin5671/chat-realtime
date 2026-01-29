import { reactive } from "vue";

export const useAlert = () => {
  const alert = reactive({
    show: false,
    title: "",
    message: "",
    type: "error",
  });

  const showAlert = (message, title = "Atención", type = "error") => {
    alert.message = message;
    alert.title = title;
    alert.type = type;
    alert.show = true;
  };

  const closeAlert = () => {
    alert.show = false;
  };

  return {
    alert,
    showAlert,
    closeAlert,
  };
};
