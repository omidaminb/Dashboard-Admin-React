import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { loginUser } from "../../../core/serviceApi";
import { useApiMutation } from "@core/hooks/useService";
import { MdCastForEducation } from "react-icons/md";
import useFieldValidation from "../../../hooks/use-field-validation";
import DefaultInput from "../../../components/form/default-Input";
import Formactions from "../../../components/form/form-actions";

const Login = () => {
  const { t } = useTranslation();
  // **ریدایرکت به صفحه اصلی درصورت موفق بودن لاگین
  const navigate = useNavigate();

  const [loginTime, setLoginTime] = useState(false);
  const [isFirstSubmited, setIsFirstSubmited] = useState(false);

  const { handleSubmit, register, formState, getFieldState, setFocus } =
    useForm();

  const { errors } = formState; //چون از گتفیلد استیت استفاده کردیم اینجا محتویات فرم استیت و جدا تعریف میکنیم

  // تعریف ولید شدن تمام اینپوت ها جهت اینکه بعد از سابمیت اول اگر هر فیلدی ولید بود رنگش سبز بشه
  const fieldName = ["mobile", "password"];
  const fieldsValidate = useFieldValidation(
    formState,
    getFieldState,
    isFirstSubmited,
    fieldName,
  );

  // ** Query
  const [responseError, setResponseError] = useState("");

  const {
    mutate: loginMutate,
    isPending,
    isSuccess,
    isError,
  } = useApiMutation(loginUser, {
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      setLoginTime(true);
      setTimeout(() => {
        navigate("/");
      }, 2000);
    },
    onError: (error) => {
      setResponseError(error);
    },
  });

  // ** focus
  useEffect(() => {
    setFocus("mobile");
  }, [responseError, isError, setFocus]);

  const onSubmit = (data) => {
    setIsFirstSubmited(true);
    loginMutate(data);
  };

  const onInvalid = () => {
    setIsFirstSubmited(true);
  };

  return (
    <>
      <div className="text-center mt-4">
        <MdCastForEducation
          style={{ fontSize: "100px", marginBottom: "2rem" }}
        />
        <h1 className="h2 mb-4"> {t("login.title")}</h1>
        <p className="lead">{t("login.introMessage")}</p>
        <div className="d-flex justify-content-center flex-wrap">
          <p className="lead">{t("login.areNotRegistered")}</p>
          <Link className="me-2 ms-2 mb-3" to="/register">
            {t("login.register")}
          </Link>
        </div>
      </div>
      <div className="card">
        <div className="card-body login">
          <div className="m-sm-4">
            <form noValidate onSubmit={handleSubmit(onSubmit, onInvalid)}>
              <DefaultInput
                label="موبایل"
                name="mobile"
                register={register}
                validationRules={{
                  required: "وارد کردن ایمیل الزامی است",
                  pattern: {
                    value: /^09\d{9}$/,
                    message: "فرمت شماره موبایل وارد شده اشتباه است",
                  },
                }}
                errors={errors}
                isValid={fieldsValidate.mobile}
              />
              <DefaultInput
                label="پسوورد"
                name="password"
                type="password"
                register={register}
                validationRules={{
                  required: "رمز عبور الزامی است",
                  minLength: {
                    value: 4,
                    message: "رمز عبور نباید کمتر از 4 کاراکتر باشد",
                  },
                }}
                errors={errors}
                isValid={fieldsValidate.password}
              />
              <div
                className="text-center mt-3"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Formactions
                  type="submit"
                  isPending={isPending || loginTime}
                  isError={isError}
                  isSuccess={isSuccess}
                  responseError={responseError}
                  submitText="وارد شوید"
                  pendingText="در حال ورورد ..."
                  successMessage="عملیات با موفقیت انجام شد. خوش آمدید ..."
                  className="btn-primary"
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
