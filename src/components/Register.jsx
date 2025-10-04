import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Box,
  Button,
  Container,
  Grid,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import signUpBackImg from "../assets/svg/signUp-back-img.svg";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    // watch,
  } = useForm();
  const [isErrorMessage, setIsErrorMessage] = useState("");
  const [isSuccessMessage, setIsSuccessMessage] = useState("");

  // const password = watch("password", "");
  // const businessName = Pets Care;
  const onSubmit = (formValues) => {
    // formValues.business_name = businessName;
    // if (formValues.password !== formValues.password_confirmation) {
    //   setIsErrorMessage("Password and Confirm Password do not match");
    //   return;
    // }

    // fetch(
    //   "https://2058-2407-d000-d-812d-c68e-a05b-7ce3-f641.ngrok-free.app/auth/signup",
    //   {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify(formValues),
    //   }
    // )
    //   .then((response) => response.json())
    //   .then((responseData) => {
    //     if (responseData.status === true) {
    //       const user = responseData.data.user;
    //       console.log("User Data:", user);
    //       setIsSuccessMessage(responseData.msg);
    //       setIsErrorMessage(""); // Clear any previous error messages
    //       reset(); // Reset the form
    //     } else {
    //       console.error("Registration Failed");
    //       setIsErrorMessage(responseData.msg);
    //       setIsSuccessMessage(""); // Clear any previous success messages
    //     }
    //   })
    //   .catch((error) => {
    //     console.error("Fetch Error:", error);
    //     setIsErrorMessage("An error occurred while submitting the form");
    //     setIsSuccessMessage("");
    //   });
  };
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsSuccessMessage("");
      setIsErrorMessage("");
    }, 3000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [isSuccessMessage, isErrorMessage]);

  return (
    <Container
      maxWidth={false}
      sx={{
        maxWidth: "90%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        marginY: 15,
      }}
    >
      <Grid container spacing={2}>
        <Grid item xs={12} md={6} lg={4}>
          <Typography
            sx={{
              color: "#000958",
              fontSize: "60px",
              fontWeight: "600",
              textAlign: { xs: "center", md: "right" },
              marginBottom: 8,
            }}
          >
            Register Here
          </Typography>
        </Grid>
        <Grid item md={6} lg={6} sx={{ display: { xs: "none", md: "block" } }}>
          <img
            src="../assets/homepageImages/signUp-icon.svg"
            alt="signUp-img"
          />
        </Grid>
      </Grid>

      {isErrorMessage && (
        <p
          style={{
            color: "red",
            fontSize: "20px",
            fontWeight: "600",
          }}
        >
          {isErrorMessage}
        </p>
      )}
      {isSuccessMessage && (
        <p
          style={{
            color: "green",
            fontSize: "20px",
            fontWeight: "600",
          }}
        >
          {isSuccessMessage}
        </p>
      )}
      <Grid
        container
        rowSpacing={5}
        columnSpacing={3}
        sx={{
          marginTop: 0,
          borderRadius: "32px",
          backgroundImage: `url(${signUpBackImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Grid item xs={12} md={6} alignSelf={"center"}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
              className="input-yourname"
              label="First Name"
              type="text"
              {...register("first_name", { required: true })}
            />
            {errors.first_name && (
              <span style={{ color: "red" }}>This field is required</span>
            )}

            <TextField
              className="input-yourname"
              label="Last Name"
              type="text"
              {...register("last_name", { required: true })}
            />
            {errors.last_name && (
              <span style={{ color: "red" }}>This field is required</span>
            )}
            <TextField
              className="input-yourname"
              label="Email"
              type="email"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <span style={{ color: "red" }}>This field is required</span>
            )}

            <TextField
              className="input-yourname"
              label="Phone No"
              type="number"
              {...register("phone_no", { required: true })}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">UK</InputAdornment>
                ),
              }}
            />
            {errors.phone_no && (
              <span style={{ color: "red" }}>This field is required</span>
            )}

            <Button
              type="submit"
              disableElevation
              sx={{
                fontSize: "16px",
                fontWeight: "600",
                bgcolor: "#000958 !important",
                borderRadius: "8px",
                width: "100%",
                paddingY: 1.5,
                marginTop: "20px",
              }}
              className="text-transform margin-left-0"
              variant="contained"
            >
              Register
            </Button>
          </form>
        </Grid>
        <Grid item xs={12} md={6}>
          <Box
            sx={{
              marginTop: {
                xs: "-20px",
                sm: "-40px",
                md: "-120px",
                lg: "-200px",
                xl: "-233px",
              },
            }}
          >
            <img
              src="../assets/homepageImages/signUp-img.svg"
              alt="signUp-img"
              width="100%"
            />
          </Box>
        </Grid>
      </Grid>

      {/* <Grid container>
        <Grid item xs={12} md={8} sx={{ margin: "0 auto" }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid
              container
              spacing={4}
              sx={{
                boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
                padding: "50px 20px",
                borderRadius: "20px",
              }}
            >
              <Grid xs={12} md={12} sx={{ textAlign: "center" }}>
                <Typography sx={{ fontSize: "30px", fontWeight: "600" }}>
                  Register Here
                </Typography>
                {isErrorMessage && (
                  <p
                    style={{
                      color: "red",
                      fontSize: "20px",
                      fontWeight: "600",
                    }}
                  >
                    {isErrorMessage}
                  </p>
                )}
                {isSuccessMessage && (
                  <p
                    style={{
                      color: "green",
                      fontSize: "20px",
                      fontWeight: "600",
                    }}
                  >
                    {isSuccessMessage}
                  </p>
                )}
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <TextField
                  className="input-yourname"
                  label="First Name"
                  {...register("first_name", { required: true })}
                />
                {errors.first_name && (
                  <span style={{ color: "red" }}>This field is required</span>
                )}
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <TextField
                  className="input-yourname"
                  label="Last Name"
                  {...register("last_name", { required: true })}
                />
                {errors.last_name && (
                  <span style={{ color: "red" }}>This field is required</span>
                )}
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <TextField
                  className="input-yourname"
                  label="Email"
                  {...register("email", { required: true })}
                />
                {errors.email && (
                  <span style={{ color: "red" }}>This field is required</span>
                )}
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <TextField
                  className="input-yourname"
                  label="Business Name"
                  disabled
                  defaultValue=Pets Care
                  {...register("business_name")}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <TextField
                  className="input-yourname"
                  type="password"
                  label="Password"
                  {...register("password", { required: true })}
                />
                {errors.password && (
                  <span style={{ color: "red" }}>This field is required</span>
                )}
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <TextField
                  className="input-yourname"
                  type="password"
                  label="Confirm Password"
                  {...register("password_confirmation", {
                    required: true,
                    validate: (value) => value === password,
                  })}
                />
                {errors.password_confirmation &&
                  errors.password_confirmation.type === "validate" && (
                    <span style={{ color: "red" }}>Passwords do not match</span>
                  )}
              </Grid>
              <Grid item xs={12} md={12}>
                <Button
                  type="submit"
                  disableElevation
                  sx={{ bgcolor: "#000958 !important", width: "100%" }}
                  className="text-transform margin-left-0"
                  variant="contained"
                >
                  Submit
                </Button>
              </Grid>
            </Grid>
          </form>
        </Grid>
      </Grid> */}
    </Container>
  );
};

export default Register;
