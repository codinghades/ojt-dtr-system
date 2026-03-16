import "antd/dist/antd.css";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
  UserOutlined,
} from "@ant-design/icons";
import { Button, Input, Form, message, Spin } from "antd";
import { useLoginAdminAuth } from "../../services/requests/useAuth";

export default function Login() {
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { mutateAsync: loginAdmin } = useLoginAdminAuth();

  const handleLogin = async (values) => {
    setIsSubmitting(true);
    try {
      const response = await loginAdmin(values);
      const username = response?.data?.user?.username;
      message.success(username ? `Welcome ${username}!` : "Login successful");
      navigate("/");
    } catch (err) {
      message.error("Invalid credentials");
      console.error("Login error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-linear-to-r from-orange-600/50 to bg-amber-500/40 ">
        <div className="h-100 w-120 bg-cyan-50/70 rounded-lg shadow-lg p-6 relative">
          <div className="h-100 w-120 bg-cyan-50 rounded-lg shadow-lg p-6 absolute -left-2 top-2">
            <div className="p-6 text-center animate-in slide-in-from-bottom transition-all duration-500">
              <h1 className="font-bold text-3xl text-gray-800 font-poppins">
                Welcome to OJT
              </h1>
              <p className="text-gray-500 text-sm font-montserrat">
                Daily Time Record
              </p>
            </div>

            <Form onFinish={handleLogin}>
              <div className="px-2 pt-2 animate-in slide-in-from-bottom transition-all duration-500">
                <Form.Item
                  name="username"
                  rules={[
                    {
                      required: true,
                      message: "Please input your username!",
                    },
                  ]}
                >
                  <Input
                    suffix={<UserOutlined className="text-gray-500" />}
                    placeholder="Username"
                    className="-mt-2 h-10 w-full p-2"
                  />
                </Form.Item>
                <Form.Item
                  name="password"
                  rules={[
                    {
                      required: true,
                      message: "Please input your password!",
                    },
                  ]}
                >
                  <Input.Password
                    placeholder="input password"
                    iconRender={(visible) =>
                      visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                    }
                    className="mt-2 h-10"
                  />
                </Form.Item>
              </div>
              <div className="-mt-5 ml-54 w-40 animate-in slide-in-from-bottom transition-all duration-500">
                <Button
                  type="link"
                  href="/forgot-password"
                  className="text-sm text-blue-400"
                >
                  Forgot Password?
                </Button>
              </div>

              <div className="mt-4 px-2 animate-in slide-in-from-bottom transition-all duration-1200">
                <Button type="primary" className="w-full " htmlType="submit">
                  Login
                </Button>
              </div>
            </Form>

            <div>
              <p className="ml-5 p-4 text-center text-sm text-gray-500 -mt-2 animate-in slide-in-from-bottom transition-all duration-1200">
                Don't have an account?
                <Button
                  type="link"
                  href="/register"
                  className="-ml-3 text-sm text-blue-400 "
                >
                  Register
                </Button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
