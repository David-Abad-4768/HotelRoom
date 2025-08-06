import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: { title: "Reservation API", version: "1.0.0" },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: [
    "src/infrastructure/routes/v1/hotel.route.js",
    "src/infrastructure/routes/v1/reservation.route.js",
    "src/infrastructure/routes/v1/room.route.js",
    "src/infrastructure/routes/v1/user.route.js",
    "src/infrastructure/routes/v1/auth.route.js",
  ],
};

const swaggerSpec = swaggerJSDoc(options);

const swaggerDocs = (app, port) => {
  app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.get("/api/v1/docs.json", (request, response) => {
    response.setHeader("Content-Type", "application/json");
    response.send(swaggerSpec);
  });
  console.log(
    `Version 1 Docs are available at https://localhost:${port}/api/v1/docs`,
  );
};

export default swaggerDocs;
