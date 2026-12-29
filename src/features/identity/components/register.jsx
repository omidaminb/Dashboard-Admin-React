import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useApiMutation } from "../../../core/hooks/useService";
import { registerUser } from "@core/serviceApi";
import { useTranslation } from "react-i18next";
import { MdCastForEducation } from "react-icons/md";
import DefaultInput from "../../../components/form/default-Input";
import Formactions from "../../../components/form/form-actions";
import useFieldValidation from "../../../hooks/use-field-validation";

const Register = () => {
  const { t } = useTranslation();

  const [loginTime, setLoginTime] = useState(false);
  const [isFirstSubmited, setIsFirstSubmited] = useState(false); //ّبررسی اولین سابمیت و اولین چک ولیدیشن
  const navigate = useNavigate(); // ریدایرکت به صفحه لاگین پس از موفقیت آمیز بودن رجیستر

  const {
    handleSubmit,
    register,
    formState,
    getFieldState,
    watch,
    trigger,
    setFocus,
  } = useForm();

  const { errors } = formState; //چون از گتفیلد استیت استفاده کردیم اینجا محتویات فرم استیت و جدا تعریف میکنیم
  const fieldNames = ["mobile", "email", "password", "confirmPassword"];
  // تعریف ولید شدن تمام اینپوت ها جهت اینکه بعد از سابمیت اول اگر هر فیلدی ولید بود رنگش سبز بشه
  const validFields = useFieldValidation(
    formState,
    getFieldState,
    isFirstSubmited,
    fieldNames,
  );

  // واچ کردن پسوورد برای اینکه هرلحظه چک بشه با ککانفریم پسوورد که اگر تغیی رکرد ارور عدم تطبیق کانفیرم پسوورد نمایش داده بشه
  const passwordWatch = watch("password");
  useEffect(() => {
    if (isFirstSubmited && passwordWatch) {
      trigger("confirmPassword"); //هروقت پسوورد عوض شد بعد از سابمیت اول بیاد کانفیرم پسوورد هم چک ولیدیشن کنه
    }
  }, [passwordWatch, trigger, isFirstSubmited]);

  // ** Query
  const [responseError, setResponseError] = useState("");

  const {
    mutate: addNewUser,
    isPending,
    isSuccess,
    isError,
  } = useApiMutation(registerUser, {
    onError: (error) => {
      setResponseError(error);
    },
    onSuccess: () => {
      setLoginTime(true);
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    },
  });

  // focus
  useEffect(() => {
    setFocus("mobile");
  }, [setFocus]);

  useEffect(() => {
    if (isError && responseError) {
      setFocus(responseError.errors[0].field);
    }
  }, [responseError, isError, setFocus]);

  const onSubmit = (data) => {
    setIsFirstSubmited(true);
    const { confirmPassword, ...userData } = data; //چون کانفیرم پسوورد و نمیخوایم جداش کردیم
    addNewUser(userData);
  };

  // در صورت ولید نبودن فرم فعال میشهدو تا پارمتر ارور و ایونت هم میتونه بگیره
  const onInvalid = () => {
    setIsFirstSubmited(true);
  };

  return (
    <>
      <div className="text-center">
        <MdCastForEducation
          style={{ fontSize: "100px", marginBottom: "2rem" }}
        />
        <h1 className="h2 mb-4"> {t("register.title")}</h1>
        <p className="lead">{t("register.introMessage")}</p>
        <div className="lead mb-2 d-flex flex-wrap justify-content-center align-content-center">
          <p>{t("register.alreadyRegistered")}</p>

          <Link className="me-2 ms-2" to="/login">
            {t("register.signin")}
          </Link>
        </div>
      </div>
      <div className="card">
        <div className="card-body register">
          <div className="m-sm-4">
            <form noValidate onSubmit={handleSubmit(onSubmit, onInvalid)}>
              <DefaultInput
                label="موبایل"
                name="mobile"
                register={register}
                errors={errors}
                isValid={validFields.mobile}
                validationRules={{
                  required: "وارد کردن ایمیل الزامی است",
                  pattern: {
                    value: /^09\d{9}$/,
                    message: "فرمت شماره موبایل وارد شده اشتباه است",
                  },
                }}
              />
              <DefaultInput
                label="ایمیل"
                name="email"
                register={register}
                errors={errors}
                isValid={validFields.email}
                validationRules={{
                  required: "وارد کردن ایمیل الزامی است",
                  pattern: {
                    value: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
                    message: "فرمت ایمیل صحیح نمی باشد",
                  },
                }}
              />
              <DefaultInput
                label="روز عبور"
                name="password"
                type="password"
                register={register}
                errors={errors}
                isValid={validFields.password}
                validationRules={{
                  required: "رمز عبور الزامی است",
                  minLength: {
                    value: 4,
                    message: "رمز عبور نباید کمتر از 4 کاراکتر باشد",
                  },
                }}
              />
              <DefaultInput
                label="تکرار رمز عبور"
                name="confirmPassword"
                type="password"
                register={register}
                errors={errors}
                isValid={validFields.confirmPassword}
                validationRules={{
                  required: "تکرار رمز عبور الزامی است",
                  validate: (value) => {
                    if (passwordWatch !== value) {
                      return "عدم تطابق با رمز وارد شده";
                    }
                  },
                }}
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
                  submitText="ثبت نام کنید "
                  pendingText="در حال انجام عملیات ..."
                  successMessage="عملیات با موفقیت انجام شد . به صفحه ثبت نام وارد میشوید ."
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

export default Register;
