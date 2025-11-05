import express from 'express';
import { apiReference } from "@scalar/express-api-reference";

const app = express();

// Sample OpenAPI/Swagger specifications for each service
const swaggerServiceA = {
  openapi: "3.0.0",
  info: {
    title: "Service A API",
    version: "1.0.0",
    description: "API documentation for Service A"
  },
  paths: {
    "/users": {
      get: {
        summary: "Get all users",
        responses: {
          "200": {
            description: "Successful response",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      id: { type: "integer" },
                      name: { type: "string" }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};

const swaggerServiceB = {
  openapi: "3.0.0",
  info: {
    title: "Service B API",
    version: "1.0.0",
    description: "API documentation for Service B"
  },
  paths: {
    "/products": {
      get: {
        summary: "Get all products",
        responses: {
          "200": {
            description: "Successful response",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      id: { type: "integer" },
                      name: { type: "string" },
                      price: { type: "number" }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};

const swaggerServiceC = {
  openapi: "3.0.0",
  info: {
    title: "Service C API",
    version: "1.0.0",
    description: "API documentation for Service C"
  },
  paths: {
    "/orders": {
      get: {
        summary: "Get all orders",
        responses: {
          "200": {
            description: "Successful response",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      id: { type: "integer" },
                      status: { type: "string" }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};

app.get("/service-a.json", (req, res) => res.json(swaggerServiceA));
app.get("/service-b.json", (req, res) => res.json(swaggerServiceB));
app.get("/service-c.json", (req, res) => res.json(swaggerServiceC));

app.use(
"/",
apiReference({
theme: "dark",
layout: "modern",
title: "API Documentation",
showToolbar: "never",
hideClientButton: true,
pageTitle: "API Docs",
// Adding this fixed the issue for me:
sources: [
{ url: "/service-a.json", title: "Service A", default: true },
{ url: "/service-b.json", title: "Service B" },
{ url: "/service-c.json", title: "Service C" },
],
})
);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});