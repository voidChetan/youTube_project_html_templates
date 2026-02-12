var jsonData =    {
  "openapi": "3.0.1",
  "info": {
    "title": "FreeProjectApi",
    "version": "1.0"
  },
  "paths": {
    "/api/BusBooking/GetAllUsers": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/login": {
      "post": {
        "tags": [
          "BusBooking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LoginUser"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/LoginUser"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/LoginUser"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/AddNewUser": {
      "post": {
        "tags": [
          "BusBooking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/User"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/User"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/User"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/UpdateUser": {
      "post": {
        "tags": [
          "BusBooking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/User"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/User"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/User"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/DeleteUserByUserId": {
      "delete": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/GetBusVendors": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusVendor"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusVendor"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusVendor"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/GetBusVendorsById": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/BusVendor"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusVendor"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusVendor"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/PutBusVendors": {
      "put": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/BusVendor"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/BusVendor"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/BusVendor"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/BusBooking/PostBusVendor": {
      "post": {
        "tags": [
          "BusBooking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/BusVendor"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/BusVendor"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/BusVendor"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/BusVendor"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusVendor"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusVendor"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/DeleteBusVendor": {
      "delete": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/BusBooking/GetBusLocations": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusLocation"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusLocation"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusLocation"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/GetBusLocationById": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/BusLocation"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusLocation"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusLocation"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/getAddressByLocationId": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "locationid",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusAddressLocation"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusAddressLocation"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusAddressLocation"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/PostBusLocationAddress": {
      "post": {
        "tags": [
          "BusBooking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/BusAddressLocation"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/BusAddressLocation"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/BusAddressLocation"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/BusAddressLocation"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusAddressLocation"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusAddressLocation"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/PutBusLocation": {
      "put": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/BusLocation"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/BusLocation"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/BusLocation"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/BusBooking/PostBusLocation": {
      "post": {
        "tags": [
          "BusBooking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/BusLocation"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/BusLocation"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/BusLocation"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/BusLocation"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusLocation"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusLocation"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/DeleteBusLocation": {
      "delete": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/BusBooking/GetAvailableRoutes": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/AvailableRouteDto"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/AvailableRouteDto"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/AvailableRouteDto"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/GetBusSchedules": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "vendorId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusScheduleDetails"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusScheduleDetails"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusScheduleDetails"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/searchBus": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "fromLocation",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "toLocation",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "travelDate",
            "in": "query",
            "schema": {
              "type": "string",
              "format": "date-time"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusScheduleDetails"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusScheduleDetails"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusScheduleDetails"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/getBookedSeats": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "shceduleId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "type": "integer",
                    "format": "int32"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "type": "integer",
                    "format": "int32"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "type": "integer",
                    "format": "int32"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/searchBus2": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "fromLocation",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "toLocation",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "travelDate",
            "in": "query",
            "schema": {
              "type": "string",
              "format": "date-time"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusScheduleDetails"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusScheduleDetails"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusScheduleDetails"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/GetBusScheduleById": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/BusSchedule"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusSchedule"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusSchedule"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/PutBusSchedule": {
      "put": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/BusSchedule"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/BusSchedule"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/BusSchedule"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/BusBooking/PostBusSchedule": {
      "post": {
        "tags": [
          "BusBooking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/BusSchedule"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/BusSchedule"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/BusSchedule"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/BusSchedule"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusSchedule"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusSchedule"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/DeleteBusSchedule": {
      "delete": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/BusBooking/GetAllBusBookings": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "vendorId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusBookingList"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusBookingList"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/BusBookingList"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/GetBusBooking": {
      "get": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/BusBooking"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusBooking"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusBooking"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/PostBusBooking": {
      "post": {
        "tags": [
          "BusBooking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/BusBookingViewModel"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/BusBookingViewModel"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/BusBookingViewModel"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/BusBooking"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusBooking"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/BusBooking"
                }
              }
            }
          }
        }
      }
    },
    "/api/BusBooking/DeleteBusBooking": {
      "delete": {
        "tags": [
          "BusBooking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/CollegeProject/GetAllUsers": {
      "get": {
        "tags": [
          "CollegeProject"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/CollegeProject/login": {
      "post": {
        "tags": [
          "CollegeProject"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LoginUser"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/LoginUser"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/LoginUser"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/CollegeProject/AddNewUser": {
      "post": {
        "tags": [
          "CollegeProject"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/User"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/User"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/User"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/CollegeProject/getAllProjects": {
      "get": {
        "tags": [
          "CollegeProject"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ProjectSubmission"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ProjectSubmission"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ProjectSubmission"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/CollegeProject/getProjectByStatus": {
      "get": {
        "tags": [
          "CollegeProject"
        ],
        "parameters": [
          {
            "name": "status",
            "in": "query",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ProjectSubmission"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ProjectSubmission"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ProjectSubmission"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/CollegeProject/getProjectByUser": {
      "get": {
        "tags": [
          "CollegeProject"
        ],
        "parameters": [
          {
            "name": "userid",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ProjectSubmission"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ProjectSubmission"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/ProjectSubmission"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/CollegeProject/getDashboard": {
      "get": {
        "tags": [
          "CollegeProject"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ProjectDashboard"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ProjectDashboard"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ProjectDashboard"
                }
              }
            }
          }
        }
      }
    },
    "/api/CollegeProject/{id}": {
      "get": {
        "tags": [
          "CollegeProject"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ProjectSubmission"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ProjectSubmission"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ProjectSubmission"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "CollegeProject"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/ProjectSubmission"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/ProjectSubmission"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/ProjectSubmission"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      },
      "delete": {
        "tags": [
          "CollegeProject"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/CollegeProject/SubmitProject": {
      "post": {
        "tags": [
          "CollegeProject"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/ProjectSubmission"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/ProjectSubmission"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/ProjectSubmission"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ProjectSubmission"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ProjectSubmission"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ProjectSubmission"
                }
              }
            }
          }
        }
      }
    },
    "/api/CollegeProject/changeProjectStatus": {
      "get": {
        "tags": [
          "CollegeProject"
        ],
        "parameters": [
          {
            "name": "projectId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "status",
            "in": "query",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "boolean"
                }
              },
              "application/json": {
                "schema": {
                  "type": "boolean"
                }
              },
              "text/json": {
                "schema": {
                  "type": "boolean"
                }
              }
            }
          }
        }
      }
    },
    "/api/Ecommerce/get-dashboard/{userId}": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/CreateCategoryWithChildren": {
      "post": {
        "tags": [
          "Ecommerce"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CategoryRequest"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/CategoryRequest"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/CategoryRequest"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/GetCategoryWithChildrenById": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/CreateParentCategory": {
      "post": {
        "tags": [
          "Ecommerce"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComparentCategoryTbl"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComparentCategoryTbl"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComparentCategoryTbl"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/GetParentCategories": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/DeleteParentCategory": {
      "delete": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/CreateChildCategory": {
      "post": {
        "tags": [
          "Ecommerce"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComchildCategoryTbl"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComchildCategoryTbl"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComchildCategoryTbl"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/GetChildCategories": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/DeleteChildCategory": {
      "delete": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-products": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-products-by-child-category": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "childCategoryId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-products-by-parent-category/{parentCategoryId}": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "parentCategoryId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/CreateCompleteProduct": {
      "post": {
        "tags": [
          "Ecommerce"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/ProductRequest"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/ProductRequest"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/ProductRequest"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/updateCompleteProduct": {
      "put": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/ProductRequest"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/ProductRequest"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/ProductRequest"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/delete-product/{id}": {
      "delete": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/create-product": {
      "post": {
        "tags": [
          "Ecommerce"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductTbl"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductTbl"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductTbl"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-product/{id}": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/update-product/{id}": {
      "put": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductTbl"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductTbl"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductTbl"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/add-product-image": {
      "post": {
        "tags": [
          "Ecommerce"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductImagesTbl"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductImagesTbl"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductImagesTbl"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-product-images/{productId}": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "productId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/update-product-image/{id}": {
      "put": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductImagesTbl"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductImagesTbl"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductImagesTbl"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/delete-product-image/{id}": {
      "delete": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/add-product-property": {
      "post": {
        "tags": [
          "Ecommerce"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductProperties"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductProperties"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductProperties"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-product-properties/{productId}": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "productId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/update-product-property/{id}": {
      "put": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductProperties"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductProperties"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComproductProperties"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/delete-product-property/{id}": {
      "delete": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/create-customer": {
      "post": {
        "tags": [
          "Ecommerce"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComcustomerTbl"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComcustomerTbl"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComcustomerTbl"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-customers": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-customer/{id}": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/update-customer/{id}": {
      "put": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComcustomerTbl"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComcustomerTbl"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComcustomerTbl"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/delete-customer/{id}": {
      "delete": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/create-address": {
      "post": {
        "tags": [
          "Ecommerce"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComcustomerAddressTbl"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComcustomerAddressTbl"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComcustomerAddressTbl"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-addresses/{custId}": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "custId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-address/{addressId}": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "addressId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/update-address/{addressId}": {
      "put": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "addressId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComcustomerAddressTbl"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComcustomerAddressTbl"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComcustomerAddressTbl"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/delete-address/{addressId}": {
      "delete": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "addressId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/add-to-cart": {
      "post": {
        "tags": [
          "Ecommerce"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComcartTbl"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComcartTbl"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComcartTbl"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-cart-items": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "userid",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-cart-by-customer/{custId}": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "custId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/update-cart-item/{cartId}": {
      "put": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "cartId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComcartTbl"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComcartTbl"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComcartTbl"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/remove-cart-item/{cartId}": {
      "delete": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "cartId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/clear-cart/{custId}": {
      "delete": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "custId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/place-order/{custId}/{addressId}": {
      "post": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "custId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "addressId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-orders": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "userid",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/get-order-details/{orderId}": {
      "get": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "orderId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/update-order/{orderId}": {
      "put": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "orderId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/eComorderTbl"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/eComorderTbl"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/eComorderTbl"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Ecommerce/cancel-order/{orderId}": {
      "delete": {
        "tags": [
          "Ecommerce"
        ],
        "parameters": [
          {
            "name": "orderId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeApp/GetDepartments": {
      "get": {
        "tags": [
          "EmployeeApp"
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeApp/GetDesignationsByDeptId": {
      "get": {
        "tags": [
          "EmployeeApp"
        ],
        "parameters": [
          {
            "name": "deptId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeApp/CreateEmployee": {
      "post": {
        "tags": [
          "EmployeeApp"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Employee"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/Employee"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/Employee"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeApp/GetEmployees": {
      "get": {
        "tags": [
          "EmployeeApp"
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeApp/{id}": {
      "get": {
        "tags": [
          "EmployeeApp"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeApp/UpdateEmployee": {
      "put": {
        "tags": [
          "EmployeeApp"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Employee"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/Employee"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/Employee"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeApp/DeleteEmployee": {
      "delete": {
        "tags": [
          "EmployeeApp"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/GetCompanies": {
      "get": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/onBoardingCompany"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/onBoardingCompany"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/onBoardingCompany"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/EmployeeOnboarding/GetCompanybyid": {
      "get": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/onBoardingCompany"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/onBoardingCompany"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/onBoardingCompany"
                }
              }
            }
          }
        }
      }
    },
    "/api/EmployeeOnboarding/PostCompany": {
      "post": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/onBoardingCompany"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/onBoardingCompany"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/onBoardingCompany"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/onBoardingCompany"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/onBoardingCompany"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/onBoardingCompany"
                }
              }
            }
          }
        }
      }
    },
    "/api/EmployeeOnboarding/PutCompany": {
      "put": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/onBoardingCompany"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/onBoardingCompany"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/onBoardingCompany"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/DeleteCompany": {
      "delete": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/getAllMaster": {
      "get": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/getDropdownMasters": {
      "get": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/GetByMasterFor": {
      "get": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "parameters": [
          {
            "name": "masterFor",
            "in": "query",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "parentMasterId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/CreateNewMaster": {
      "post": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/onboardingMaster"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/onboardingMaster"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/onboardingMaster"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/UpdateMaster": {
      "post": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/onboardingMaster"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/onboardingMaster"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/onboardingMaster"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/DeleteMasterById": {
      "delete": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/GetEmployees": {
      "get": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/filterEmployees": {
      "post": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/EmployeeFilterDto"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/EmployeeFilterDto"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/EmployeeFilterDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/GetEmployeeById": {
      "get": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/register": {
      "post": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/EmployeeRegistrationViewModel"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/EmployeeRegistrationViewModel"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/EmployeeRegistrationViewModel"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/UpdateEmployee": {
      "put": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/EmployeeRegistrationViewModel"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/EmployeeRegistrationViewModel"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/EmployeeRegistrationViewModel"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/EmployeeOnboarding/{id}": {
      "delete": {
        "tags": [
          "EmployeeOnboarding"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/filter-enquiries": {
      "post": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "FilterEnquiries",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryFilter"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryFilter"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryFilter"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/get-enquiries": {
      "get": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "GetEnquiries",
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/get-enquiry/{id}": {
      "get": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "GetEnquiryById",
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/create-enquiry": {
      "post": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "CreateEnquiry",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Enquiry"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/Enquiry"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/Enquiry"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/update-enquiry/{id}": {
      "put": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "UpdateEnquiry",
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Enquiry"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/Enquiry"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/Enquiry"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/delete-enquiry/{id}": {
      "delete": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "DeleteEnquiry",
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/get-categories": {
      "get": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "GetCategories",
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/create-category": {
      "post": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "CreateCategory",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryCategory"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryCategory"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryCategory"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/update-category/{id}": {
      "put": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "UpdateCategory",
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryCategory"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryCategory"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryCategory"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/delete-category/{id}": {
      "delete": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "DeleteCategory",
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/get-statuses": {
      "get": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "GetStatuses",
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/create-status": {
      "post": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "CreateStatus",
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryStatus"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryStatus"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryStatus"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/update-status/{id}": {
      "put": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "UpdateStatus",
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryStatus"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryStatus"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/EnquiryStatus"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Enquiry/delete-status/{id}": {
      "delete": {
        "tags": [
          "Enquiry"
        ],
        "operationId": "DeleteStatus",
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/FeesTracking/GetDashboardStats": {
      "get": {
        "tags": [
          "FeesTracking"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/Dashboardstatsdto"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Dashboardstatsdto"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/Dashboardstatsdto"
                }
              }
            }
          }
        }
      }
    },
    "/api/FeesTracking/FilterEnrollments": {
      "post": {
        "tags": [
          "FeesTracking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Studentfilterdto"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/Studentfilterdto"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/Studentfilterdto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/StudentFee"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/StudentFee"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/StudentFee"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/FeesTracking/getAllEnrollments": {
      "get": {
        "tags": [
          "FeesTracking"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/StudentFeeDto"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/StudentFeeDto"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/StudentFeeDto"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/FeesTracking/{id}": {
      "get": {
        "tags": [
          "FeesTracking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/StudentFee"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/StudentFee"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/StudentFee"
                }
              }
            }
          }
        }
      }
    },
    "/api/FeesTracking/addNewEnrollment": {
      "post": {
        "tags": [
          "FeesTracking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/StudentFee"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/StudentFee"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/StudentFee"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/StudentFee"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/StudentFee"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/StudentFee"
                }
              }
            }
          }
        }
      }
    },
    "/api/FeesTracking/updateEnrollment": {
      "put": {
        "tags": [
          "FeesTracking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/StudentFee"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/StudentFee"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/StudentFee"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/FeesTracking/SoftDeleteById": {
      "delete": {
        "tags": [
          "FeesTracking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/FeesTracking/DeleteById": {
      "delete": {
        "tags": [
          "FeesTracking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/FeesTracking/batches": {
      "get": {
        "tags": [
          "FeesTracking"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/studentFeesBatch"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/studentFeesBatch"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/studentFeesBatch"
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "FeesTracking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/studentFeesBatch"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/studentFeesBatch"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/studentFeesBatch"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/studentFeesBatch"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/studentFeesBatch"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/studentFeesBatch"
                }
              }
            }
          }
        }
      }
    },
    "/api/FeesTracking/batches/{id}": {
      "get": {
        "tags": [
          "FeesTracking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/studentFeesBatch"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/studentFeesBatch"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/studentFeesBatch"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "FeesTracking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/studentFeesBatch"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/studentFeesBatch"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/studentFeesBatch"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      },
      "delete": {
        "tags": [
          "FeesTracking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/GoalTracker/trend": {
      "get": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "frequency",
            "in": "query",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "date",
            "in": "query",
            "schema": {
              "type": "string",
              "format": "date-time"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/GoalTracker/complete": {
      "post": {
        "tags": [
          "GoalTracker"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/TaskCompletionDto"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/TaskCompletionDto"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/TaskCompletionDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/GoalTracker/dashboardTaskbyDatenfrequency": {
      "get": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "selectedDate",
            "in": "query",
            "schema": {
              "type": "string",
              "format": "date-time"
            }
          },
          {
            "name": "frequency",
            "in": "query",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/GoalTracker/dashboard": {
      "get": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/GoalTracker/recent-activity": {
      "get": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/GoalTracker/getAllUsers": {
      "get": {
        "tags": [
          "GoalTracker"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/UserMasterView"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/UserMasterView"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/UserMasterView"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/GoalTracker/getUserById": {
      "get": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              }
            }
          }
        }
      }
    },
    "/api/GoalTracker/register": {
      "post": {
        "tags": [
          "GoalTracker"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterView"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterView"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterView"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              }
            }
          }
        }
      }
    },
    "/api/GoalTracker/login": {
      "post": {
        "tags": [
          "GoalTracker"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UserLogin"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/UserLogin"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/UserLogin"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              }
            }
          }
        }
      }
    },
    "/api/GoalTracker/updateUser": {
      "put": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterNew"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterNew"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterNew"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/GoalTracker/deleteUserById": {
      "delete": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/GoalTracker/getAllTasks": {
      "get": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/TaskView"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/TaskView"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/TaskView"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/GoalTracker/getTask/{id}": {
      "get": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/TaskModel"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/TaskModel"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/TaskModel"
                }
              }
            }
          }
        }
      }
    },
    "/api/GoalTracker/createTask": {
      "post": {
        "tags": [
          "GoalTracker"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/TaskModel"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/TaskModel"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/TaskModel"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/Task"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Task"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/Task"
                }
              }
            }
          }
        }
      }
    },
    "/api/GoalTracker/updateTask/{id}": {
      "put": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/TaskModel"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/TaskModel"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/TaskModel"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/GoalTracker/deleteTask/{id}": {
      "delete": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/GoalTracker/getAllGoalsByUser": {
      "get": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/GoalViewList"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/GoalViewList"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/GoalViewList"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/GoalTracker/getGoal/{id}": {
      "get": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/GoalView"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GoalView"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/GoalView"
                }
              }
            }
          }
        }
      }
    },
    "/api/GoalTracker/createGoalWithMilestones": {
      "post": {
        "tags": [
          "GoalTracker"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GoalView"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/GoalView"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/GoalView"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/GoalView"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GoalView"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/GoalView"
                }
              }
            }
          }
        }
      }
    },
    "/api/GoalTracker/updateGoalWithMilestones/{id}": {
      "put": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GoalView"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/GoalView"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/GoalView"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/GoalTracker/deleteGoal/{id}": {
      "delete": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/GoalTracker/createReminder": {
      "post": {
        "tags": [
          "GoalTracker"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Reminder"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/Reminder"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/Reminder"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/Reminder"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Reminder"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/Reminder"
                }
              }
            }
          }
        }
      }
    },
    "/api/GoalTracker/getReminders": {
      "get": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Reminder"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Reminder"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/Reminder"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/GoalTracker/getReminder/{id}": {
      "get": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/Reminder"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/Reminder"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/Reminder"
                }
              }
            }
          }
        }
      }
    },
    "/api/GoalTracker/updateReminder/{id}": {
      "put": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Reminder"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/Reminder"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/Reminder"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/GoalTracker/deleteReminder/{id}": {
      "delete": {
        "tags": [
          "GoalTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/LeaveTracker/dashboard/{empId}": {
      "get": {
        "tags": [
          "LeaveTracker"
        ],
        "parameters": [
          {
            "name": "empId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/LeaveTracker/login": {
      "post": {
        "tags": [
          "LeaveTracker"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LoginRequestModel"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/LoginRequestModel"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/LoginRequestModel"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/LeaveTracker/getAllEmployee": {
      "get": {
        "tags": [
          "LeaveTracker"
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/LeaveTracker/getEmployeeById": {
      "get": {
        "tags": [
          "LeaveTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/LeaveTracker/CreateNewEmployee": {
      "post": {
        "tags": [
          "LeaveTracker"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LeaveEmp"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/LeaveEmp"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/LeaveEmp"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/LeaveTracker/UpdateEmployee": {
      "put": {
        "tags": [
          "LeaveTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LeaveEmp"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/LeaveEmp"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/LeaveEmp"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/LeaveTracker/DeleteEmployee": {
      "delete": {
        "tags": [
          "LeaveTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/LeaveTracker/GetAllBalances": {
      "get": {
        "tags": [
          "LeaveTracker"
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/LeaveTracker/GetBalanceByEmployee": {
      "get": {
        "tags": [
          "LeaveTracker"
        ],
        "parameters": [
          {
            "name": "empId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/LeaveTracker/AddLeaveBalance": {
      "post": {
        "tags": [
          "LeaveTracker"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LeaveEmpBalance"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/LeaveEmpBalance"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/LeaveEmpBalance"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/LeaveTracker/deleteBalanceById": {
      "delete": {
        "tags": [
          "LeaveTracker"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/LeaveTracker/request": {
      "post": {
        "tags": [
          "LeaveTracker"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LeaveEmpRequest"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/LeaveEmpRequest"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/LeaveEmpRequest"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      },
      "get": {
        "tags": [
          "LeaveTracker"
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/LeaveTracker/GetLeaveRequestsbyEmpId": {
      "get": {
        "tags": [
          "LeaveTracker"
        ],
        "parameters": [
          {
            "name": "empid",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/GetDashboardSummary": {
      "get": {
        "tags": [
          "ProjectCompetition"
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/competition": {
      "post": {
        "tags": [
          "ProjectCompetition"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Competition"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/Competition"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/Competition"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/update/{id}": {
      "put": {
        "tags": [
          "ProjectCompetition"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Competition"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/Competition"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/Competition"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/delete/{id}": {
      "delete": {
        "tags": [
          "ProjectCompetition"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/GetAllCompetition": {
      "get": {
        "tags": [
          "ProjectCompetition"
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/competition/{id}": {
      "get": {
        "tags": [
          "ProjectCompetition"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/all-users": {
      "get": {
        "tags": [
          "ProjectCompetition"
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/register": {
      "post": {
        "tags": [
          "ProjectCompetition"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CreateUserRequest"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/CreateUserRequest"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/CreateUserRequest"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/login": {
      "post": {
        "tags": [
          "ProjectCompetition"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/LoginRequest"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/LoginRequest"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/LoginRequest"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/user/{id}": {
      "get": {
        "tags": [
          "ProjectCompetition"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/project": {
      "post": {
        "tags": [
          "ProjectCompetition"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CollgeProjectSubmission"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/CollgeProjectSubmission"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/CollgeProjectSubmission"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/update-submission/{id}": {
      "put": {
        "tags": [
          "ProjectCompetition"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CollgeProjectSubmission"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/CollgeProjectSubmission"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/CollgeProjectSubmission"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/delete-submission/{id}": {
      "delete": {
        "tags": [
          "ProjectCompetition"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/project/{id}": {
      "get": {
        "tags": [
          "ProjectCompetition"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/project/approve/{id}": {
      "put": {
        "tags": [
          "ProjectCompetition"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/project/reject/{id}": {
      "put": {
        "tags": [
          "ProjectCompetition"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/project/winner/{id}": {
      "put": {
        "tags": [
          "ProjectCompetition"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "rank",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 1
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/ProjectCompetition/project/byCompetition/{competitionId}": {
      "get": {
        "tags": [
          "ProjectCompetition"
        ],
        "parameters": [
          {
            "name": "competitionId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/SmartParking/getAllUsersByClientId": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "clientId",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/UserMasterView"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/UserMasterView"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/UserMasterView"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/getUserById": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/register": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterViewClient"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterViewClient"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterViewClient"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/login": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UserLogin"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/UserLogin"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/UserLogin"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/updateUser": {
      "put": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterNew"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterNew"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterNew"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/SmartParking/deleteUserById": {
      "delete": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/SmartParking/GetAllClients": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/AddClient": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GetWClients"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/GetWClients"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/GetWClients"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/UpdateClient": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GetWClients"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/GetWClients"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/GetWClients"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/DeleteClient": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetAllSites": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "clientid",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetSiteById": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/AddClientSite": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GetVSiteMasterView"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/GetVSiteMasterView"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/GetVSiteMasterView"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/UpdateSite": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GetVSiteMasterView"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/GetVSiteMasterView"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/GetVSiteMasterView"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/DeleteSite": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetFloorsByBuildingId": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetFloorsBySiteId": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetBuildingBySiteId": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetAllFloor": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetSitesByClientId": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/AddFloor": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GetVFloors"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/GetVFloors"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/GetVFloors"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/UpdateFloor": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GetVFloors"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/GetVFloors"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/GetVFloors"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/DeleteFloor": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetAllParkingByClientId": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetAllParkingByFloor": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetAllParkingByBuilding": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetAllParkingBySite": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetAllParking": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetAllActiveParking": {
      "get": {
        "tags": [
          "SmartParking"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/AddParking": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GetVParkings"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/GetVParkings"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/GetVParkings"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/MarExit": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/ExitParking"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/ExitParking"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/ExitParking"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/DeleteParking": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/SmartParking/GetAdminAllParkings": {
      "post": {
        "tags": [
          "SmartParking"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/AllParkingSearch"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/AllParkingSearch"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/AllParkingSearch"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/Survey/getAllUsers": {
      "get": {
        "tags": [
          "Survey"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/UserMasterView"
                  }
                }
              },
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/UserMasterView"
                  }
                }
              },
              "text/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/UserMasterView"
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/Survey/getUserById": {
      "get": {
        "tags": [
          "Survey"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              }
            }
          }
        }
      }
    },
    "/api/Survey/register": {
      "post": {
        "tags": [
          "Survey"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterView"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterView"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterView"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              }
            }
          }
        }
      }
    },
    "/api/Survey/login": {
      "post": {
        "tags": [
          "Survey"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UserLogin"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/UserLogin"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/UserLogin"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/UserMasterNew"
                }
              }
            }
          }
        }
      }
    },
    "/api/Survey/updateUser": {
      "put": {
        "tags": [
          "Survey"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterNew"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterNew"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/UserMasterNew"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Survey/deleteUserById": {
      "delete": {
        "tags": [
          "Survey"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Survey/CreateSurveyWithQuestions": {
      "post": {
        "tags": [
          "Survey"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CreateSurveyDto"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/CreateSurveyDto"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/CreateSurveyDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Survey/CreateSurvey": {
      "post": {
        "tags": [
          "Survey"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/Survey"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/Survey"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/Survey"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Survey/GetAllSurveys": {
      "get": {
        "tags": [
          "Survey"
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Survey/GetSurveysByUser/{userId}": {
      "get": {
        "tags": [
          "Survey"
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Survey/AddQuestion": {
      "post": {
        "tags": [
          "Survey"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/SurveyQuestion"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/SurveyQuestion"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/SurveyQuestion"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Survey/GetQuestionsBySurveyId/{surveyId}": {
      "get": {
        "tags": [
          "Survey"
        ],
        "parameters": [
          {
            "name": "surveyId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Survey/AddOption": {
      "post": {
        "tags": [
          "Survey"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/SurveyQuestionOption"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/SurveyQuestionOption"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/SurveyQuestionOption"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Survey/GetOptionsByQuestionId/{questionId}": {
      "get": {
        "tags": [
          "Survey"
        ],
        "parameters": [
          {
            "name": "questionId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Survey/GetSurveyQuestionsWithOptions/{surveyId}": {
      "get": {
        "tags": [
          "Survey"
        ],
        "parameters": [
          {
            "name": "surveyId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Survey/SubmitSurvey": {
      "post": {
        "tags": [
          "Survey"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/SubmitSurveyRequest"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/SubmitSurveyRequest"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/SubmitSurveyRequest"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/Survey/survey-response-by-survey/{surveyId}": {
      "get": {
        "tags": [
          "Survey"
        ],
        "parameters": [
          {
            "name": "surveyId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/UserApp/CreateNewUser": {
      "post": {
        "tags": [
          "UserApp"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UserView"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/UserView"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/UserView"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/UserApp/login": {
      "post": {
        "tags": [
          "UserApp"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UserModel"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/UserModel"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/UserModel"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/UserApp/refresh": {
      "post": {
        "tags": [
          "UserApp"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/JWTLoginRefreshModel"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/JWTLoginRefreshModel"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/JWTLoginRefreshModel"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/UserApp/GetAllUsers": {
      "get": {
        "tags": [
          "UserApp"
        ],
        "responses": {
          "200": {
            "description": "OK",
            "content": {
              "text/plain": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              },
              "text/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/UserApp/searchUsers": {
      "get": {
        "tags": [
          "UserApp"
        ],
        "parameters": [
          {
            "name": "searchText",
            "in": "query",
            "schema": {
              "type": "string",
              "default": ""
            }
          },
          {
            "name": "pageNumber",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 1
            }
          },
          {
            "name": "pageSize",
            "in": "query",
            "schema": {
              "type": "integer",
              "format": "int32",
              "default": 20
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/UserApp/send-reset-otp": {
      "post": {
        "tags": [
          "UserApp"
        ],
        "parameters": [
          {
            "name": "emailId",
            "in": "query",
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/UserApp/verify-otp-reset-password": {
      "post": {
        "tags": [
          "UserApp"
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/VerifyOtpRequest"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/VerifyOtpRequest"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/VerifyOtpRequest"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    },
    "/api/UserApp/update-password/{customerId}": {
      "put": {
        "tags": [
          "UserApp"
        ],
        "parameters": [
          {
            "name": "customerId",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/UpdatePasswordRequest"
              }
            },
            "text/json": {
              "schema": {
                "$ref": "#/components/schemas/UpdatePasswordRequest"
              }
            },
            "application/*+json": {
              "schema": {
                "$ref": "#/components/schemas/UpdatePasswordRequest"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "OK"
          }
        }
      }
    }
  },
  "components": {
    "schemas": {
      "AggregateException": {
        "type": "object",
        "properties": {
          "targetSite": {
            "$ref": "#/components/schemas/MethodBase"
          },
          "data": {
            "type": "object",
            "additionalProperties": { },
            "nullable": true,
            "readOnly": true
          },
          "innerException": {
            "$ref": "#/components/schemas/Exception"
          },
          "helpLink": {
            "type": "string",
            "nullable": true
          },
          "source": {
            "type": "string",
            "nullable": true
          },
          "hResult": {
            "type": "integer",
            "format": "int32"
          },
          "stackTrace": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "innerExceptions": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/Exception"
            },
            "nullable": true,
            "readOnly": true
          },
          "message": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          }
        },
        "additionalProperties": false
      },
      "AllParkingSearch": {
        "type": "object",
        "properties": {
          "clientId": {
            "type": "integer",
            "format": "int32"
          },
          "siteId": {
            "type": "integer",
            "format": "int32"
          },
          "buildingId": {
            "type": "integer",
            "format": "int32"
          },
          "floorId": {
            "type": "integer",
            "format": "int32"
          },
          "fromDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "toDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "vehicleNo": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "AnswerDto": {
        "type": "object",
        "properties": {
          "questionId": {
            "type": "integer",
            "format": "int32"
          },
          "selectedOptionIds": {
            "type": "array",
            "items": {
              "type": "integer",
              "format": "int32"
            },
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "ApiResponse": {
        "type": "object",
        "properties": {
          "message": {
            "type": "string",
            "nullable": true
          },
          "result": {
            "type": "boolean"
          },
          "data": {
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "Assembly": {
        "type": "object",
        "properties": {
          "definedTypes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/TypeInfo"
            },
            "nullable": true,
            "readOnly": true
          },
          "exportedTypes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/Type"
            },
            "nullable": true,
            "readOnly": true
          },
          "codeBase": {
            "type": "string",
            "nullable": true,
            "readOnly": true,
            "deprecated": true
          },
          "entryPoint": {
            "$ref": "#/components/schemas/MethodInfo"
          },
          "fullName": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "imageRuntimeVersion": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "isDynamic": {
            "type": "boolean",
            "readOnly": true
          },
          "location": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "reflectionOnly": {
            "type": "boolean",
            "readOnly": true
          },
          "isCollectible": {
            "type": "boolean",
            "readOnly": true
          },
          "isFullyTrusted": {
            "type": "boolean",
            "readOnly": true
          },
          "customAttributes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeData"
            },
            "nullable": true,
            "readOnly": true
          },
          "escapedCodeBase": {
            "type": "string",
            "nullable": true,
            "readOnly": true,
            "deprecated": true
          },
          "manifestModule": {
            "$ref": "#/components/schemas/Module"
          },
          "modules": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/Module"
            },
            "nullable": true,
            "readOnly": true
          },
          "globalAssemblyCache": {
            "type": "boolean",
            "readOnly": true,
            "deprecated": true
          },
          "hostContext": {
            "type": "integer",
            "format": "int64",
            "readOnly": true
          },
          "securityRuleSet": {
            "$ref": "#/components/schemas/SecurityRuleSet"
          }
        },
        "additionalProperties": false
      },
      "AvailableRouteDto": {
        "type": "object",
        "properties": {
          "fromLocationName": {
            "type": "string",
            "nullable": true
          },
          "toLocationName": {
            "type": "string",
            "nullable": true
          },
          "scheduleDate": {
            "type": "string",
            "format": "date-time"
          },
          "busCount": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "Batchstatsdto": {
        "type": "object",
        "properties": {
          "batchid": {
            "type": "integer",
            "format": "int32"
          },
          "batchname": {
            "type": "string",
            "nullable": true
          },
          "totalamount": {
            "type": "number",
            "format": "double"
          },
          "totalreceived": {
            "type": "number",
            "format": "double"
          },
          "totalpending": {
            "type": "number",
            "format": "double"
          }
        },
        "additionalProperties": false
      },
      "BusAddressLocation": {
        "type": "object",
        "properties": {
          "locationPointId": {
            "type": "integer",
            "format": "int32"
          },
          "locationId": {
            "type": "integer",
            "format": "int32"
          },
          "locationTitle": {
            "type": "string",
            "nullable": true
          },
          "locationAddress": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "BusBooking": {
        "type": "object",
        "properties": {
          "bookingId": {
            "type": "integer",
            "format": "int32"
          },
          "custId": {
            "type": "integer",
            "format": "int32"
          },
          "bookingDate": {
            "type": "string",
            "format": "date-time"
          },
          "scheduleId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "BusBookingList": {
        "type": "object",
        "properties": {
          "bookingId": {
            "type": "integer",
            "format": "int32"
          },
          "busName": {
            "type": "string",
            "nullable": true
          },
          "fromLocation": {
            "type": "string",
            "nullable": true
          },
          "toLocation": {
            "type": "string",
            "nullable": true
          },
          "travelDate": {
            "type": "string",
            "format": "date-time"
          },
          "vendorName": {
            "type": "string",
            "nullable": true
          },
          "customerName": {
            "type": "string",
            "nullable": true
          },
          "emailId": {
            "type": "string",
            "nullable": true
          },
          "busVehicleNo": {
            "type": "string",
            "nullable": true
          },
          "seatNos": {
            "type": "array",
            "items": {
              "type": "integer",
              "format": "int32"
            },
            "nullable": true
          },
          "vendorId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "BusBookingPassenger": {
        "type": "object",
        "properties": {
          "passengerId": {
            "type": "integer",
            "format": "int32"
          },
          "bookingId": {
            "type": "integer",
            "format": "int32"
          },
          "passengerName": {
            "type": "string",
            "nullable": true
          },
          "age": {
            "type": "integer",
            "format": "int32"
          },
          "gender": {
            "type": "string",
            "nullable": true
          },
          "seatNo": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "BusBookingViewModel": {
        "type": "object",
        "properties": {
          "bookingId": {
            "type": "integer",
            "format": "int32"
          },
          "custId": {
            "type": "integer",
            "format": "int32"
          },
          "bookingDate": {
            "type": "string",
            "format": "date-time"
          },
          "scheduleId": {
            "type": "integer",
            "format": "int32"
          },
          "busBookingPassengers": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/BusBookingPassenger"
            },
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "BusLocation": {
        "type": "object",
        "properties": {
          "locationId": {
            "type": "integer",
            "format": "int32"
          },
          "locationName": {
            "type": "string",
            "nullable": true
          },
          "code": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "BusSchedule": {
        "type": "object",
        "properties": {
          "scheduleId": {
            "type": "integer",
            "format": "int32"
          },
          "vendorId": {
            "type": "integer",
            "format": "int32"
          },
          "busName": {
            "type": "string",
            "nullable": true
          },
          "busVehicleNo": {
            "type": "string",
            "nullable": true
          },
          "fromLocation": {
            "type": "integer",
            "format": "int32"
          },
          "toLocation": {
            "type": "integer",
            "format": "int32"
          },
          "departureTime": {
            "type": "string",
            "format": "date-time"
          },
          "arrivalTime": {
            "type": "string",
            "format": "date-time"
          },
          "scheduleDate": {
            "type": "string",
            "format": "date-time"
          },
          "price": {
            "type": "number",
            "format": "double"
          },
          "totalSeats": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "BusScheduleDetails": {
        "type": "object",
        "properties": {
          "availableSeats": {
            "type": "integer",
            "format": "int32"
          },
          "totalSeats": {
            "type": "integer",
            "format": "int32"
          },
          "price": {
            "type": "number",
            "format": "double"
          },
          "arrivalTime": {
            "type": "string",
            "format": "date-time"
          },
          "scheduleId": {
            "type": "integer",
            "format": "int32"
          },
          "departureTime": {
            "type": "string",
            "format": "date-time"
          },
          "busName": {
            "type": "string",
            "nullable": true
          },
          "busVehicleNo": {
            "type": "string",
            "nullable": true
          },
          "fromLocationName": {
            "type": "string",
            "nullable": true
          },
          "toLocationName": {
            "type": "string",
            "nullable": true
          },
          "vendorName": {
            "type": "string",
            "nullable": true
          },
          "scheduleDate": {
            "type": "string",
            "format": "date-time"
          },
          "vendorId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "BusVendor": {
        "type": "object",
        "properties": {
          "vendorId": {
            "type": "integer",
            "format": "int32"
          },
          "vendorName": {
            "type": "string",
            "nullable": true
          },
          "contactNo": {
            "type": "string",
            "nullable": true
          },
          "emailId": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "CallingConventions": {
        "enum": [
          1,
          2,
          3,
          32,
          64
        ],
        "type": "integer",
        "format": "int32"
      },
      "CategoryRequest": {
        "type": "object",
        "properties": {
          "parentCategory": {
            "$ref": "#/components/schemas/eComparentCategoryTbl"
          },
          "childCategories": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/eComchildCategoryTbl"
            },
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "CollgeProjectSubmission": {
        "required": [
          "competitionId",
          "projectTitle",
          "userId"
        ],
        "type": "object",
        "properties": {
          "submissionId": {
            "type": "integer",
            "format": "int32"
          },
          "competitionId": {
            "type": "integer",
            "format": "int32"
          },
          "userId": {
            "type": "integer",
            "format": "int32"
          },
          "projectTitle": {
            "maxLength": 100,
            "minLength": 1,
            "type": "string"
          },
          "description": {
            "maxLength": 500,
            "type": "string",
            "nullable": true
          },
          "githubLink": {
            "maxLength": 200,
            "type": "string",
            "nullable": true
          },
          "submissionDate": {
            "type": "string",
            "format": "date-time"
          },
          "status": {
            "maxLength": 20,
            "type": "string",
            "nullable": true
          },
          "rank": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "Competition": {
        "required": [
          "endDate",
          "startDate",
          "title"
        ],
        "type": "object",
        "properties": {
          "competitionId": {
            "type": "integer",
            "format": "int32"
          },
          "title": {
            "maxLength": 100,
            "minLength": 1,
            "type": "string"
          },
          "description": {
            "maxLength": 500,
            "type": "string",
            "nullable": true
          },
          "startDate": {
            "type": "string",
            "format": "date-time"
          },
          "endDate": {
            "type": "string",
            "format": "date-time"
          },
          "status": {
            "maxLength": 20,
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "ConstructorInfo": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "declaringType": {
            "$ref": "#/components/schemas/Type"
          },
          "reflectedType": {
            "$ref": "#/components/schemas/Type"
          },
          "module": {
            "$ref": "#/components/schemas/Module"
          },
          "customAttributes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeData"
            },
            "nullable": true,
            "readOnly": true
          },
          "isCollectible": {
            "type": "boolean",
            "readOnly": true
          },
          "metadataToken": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          },
          "attributes": {
            "$ref": "#/components/schemas/MethodAttributes"
          },
          "methodImplementationFlags": {
            "$ref": "#/components/schemas/MethodImplAttributes"
          },
          "callingConvention": {
            "$ref": "#/components/schemas/CallingConventions"
          },
          "isAbstract": {
            "type": "boolean",
            "readOnly": true
          },
          "isConstructor": {
            "type": "boolean",
            "readOnly": true
          },
          "isFinal": {
            "type": "boolean",
            "readOnly": true
          },
          "isHideBySig": {
            "type": "boolean",
            "readOnly": true
          },
          "isSpecialName": {
            "type": "boolean",
            "readOnly": true
          },
          "isStatic": {
            "type": "boolean",
            "readOnly": true
          },
          "isVirtual": {
            "type": "boolean",
            "readOnly": true
          },
          "isAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isFamily": {
            "type": "boolean",
            "readOnly": true
          },
          "isFamilyAndAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isFamilyOrAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isPrivate": {
            "type": "boolean",
            "readOnly": true
          },
          "isPublic": {
            "type": "boolean",
            "readOnly": true
          },
          "isConstructedGenericMethod": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericMethod": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericMethodDefinition": {
            "type": "boolean",
            "readOnly": true
          },
          "containsGenericParameters": {
            "type": "boolean",
            "readOnly": true
          },
          "methodHandle": {
            "$ref": "#/components/schemas/RuntimeMethodHandle"
          },
          "isSecurityCritical": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecuritySafeCritical": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecurityTransparent": {
            "type": "boolean",
            "readOnly": true
          },
          "memberType": {
            "$ref": "#/components/schemas/MemberTypes"
          }
        },
        "additionalProperties": false
      },
      "CreateQuestionOptionDto": {
        "type": "object",
        "properties": {
          "optionText": {
            "type": "string",
            "nullable": true
          },
          "displayOrder": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "CreateSurveyDto": {
        "type": "object",
        "properties": {
          "userId": {
            "type": "integer",
            "format": "int32"
          },
          "surveyTitle": {
            "type": "string",
            "nullable": true
          },
          "surveyDescription": {
            "type": "string",
            "nullable": true
          },
          "endDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "questions": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CreateSurveyQuestionDto"
            },
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "CreateSurveyQuestionDto": {
        "type": "object",
        "properties": {
          "questionText": {
            "type": "string",
            "nullable": true
          },
          "displayOrder": {
            "type": "integer",
            "format": "int32"
          },
          "options": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CreateQuestionOptionDto"
            },
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "CreateUserRequest": {
        "type": "object",
        "properties": {
          "fullName": {
            "type": "string",
            "nullable": true
          },
          "email": {
            "type": "string",
            "nullable": true
          },
          "password": {
            "type": "string",
            "nullable": true
          },
          "collegeName": {
            "type": "string",
            "nullable": true
          },
          "role": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "CustomAttributeData": {
        "type": "object",
        "properties": {
          "attributeType": {
            "$ref": "#/components/schemas/Type"
          },
          "constructor": {
            "$ref": "#/components/schemas/ConstructorInfo"
          },
          "constructorArguments": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeTypedArgument"
            },
            "nullable": true,
            "readOnly": true
          },
          "namedArguments": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeNamedArgument"
            },
            "nullable": true,
            "readOnly": true
          }
        },
        "additionalProperties": false
      },
      "CustomAttributeNamedArgument": {
        "type": "object",
        "properties": {
          "memberInfo": {
            "$ref": "#/components/schemas/MemberInfo"
          },
          "typedValue": {
            "$ref": "#/components/schemas/CustomAttributeTypedArgument"
          },
          "memberName": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "isField": {
            "type": "boolean",
            "readOnly": true
          }
        },
        "additionalProperties": false
      },
      "CustomAttributeTypedArgument": {
        "type": "object",
        "properties": {
          "argumentType": {
            "$ref": "#/components/schemas/Type"
          },
          "value": {
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "Dashboardstatsdto": {
        "type": "object",
        "properties": {
          "totalbatches": {
            "type": "integer",
            "format": "int32"
          },
          "totalamounttobereceived": {
            "type": "number",
            "format": "double"
          },
          "totalreceived": {
            "type": "number",
            "format": "double"
          },
          "totalpending": {
            "type": "number",
            "format": "double"
          },
          "batchwisestats": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/Batchstatsdto"
            },
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "Employee": {
        "required": [
          "email",
          "fullName"
        ],
        "type": "object",
        "properties": {
          "employeeId": {
            "type": "integer",
            "format": "int32"
          },
          "fullName": {
            "maxLength": 150,
            "minLength": 0,
            "type": "string"
          },
          "email": {
            "minLength": 1,
            "type": "string",
            "format": "email"
          },
          "phone": {
            "maxLength": 10,
            "minLength": 10,
            "type": "string",
            "nullable": true
          },
          "gender": {
            "maxLength": 6,
            "type": "string",
            "nullable": true
          },
          "dateOfJoining": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "departmentId": {
            "type": "integer",
            "format": "int32"
          },
          "designationId": {
            "type": "integer",
            "format": "int32"
          },
          "employeeType": {
            "type": "string",
            "nullable": true
          },
          "salary": {
            "type": "number",
            "format": "double",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "EmployeeExperience": {
        "type": "object",
        "properties": {
          "experienceId": {
            "type": "integer",
            "format": "int32"
          },
          "employeeId": {
            "type": "integer",
            "format": "int32"
          },
          "employerName": {
            "type": "string",
            "nullable": true
          },
          "postHeld": {
            "type": "string",
            "nullable": true
          },
          "fromDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "toDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "reasonForLeaving": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "EmployeeFamilyMembers": {
        "type": "object",
        "properties": {
          "familyMemberId": {
            "type": "integer",
            "format": "int32"
          },
          "employeeId": {
            "type": "integer",
            "format": "int32"
          },
          "name": {
            "type": "string",
            "nullable": true
          },
          "yearOfBirth": {
            "type": "string",
            "nullable": true
          },
          "relation": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "EmployeeFilterDto": {
        "type": "object",
        "properties": {
          "employeeId": {
            "type": "integer",
            "format": "int32"
          },
          "fullName": {
            "type": "string",
            "nullable": true
          },
          "department": {
            "type": "integer",
            "format": "int32"
          },
          "designation": {
            "type": "integer",
            "format": "int32"
          },
          "fromDateOfJoining": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "toDateOfJoining": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "email": {
            "type": "string",
            "nullable": true
          },
          "phone1": {
            "type": "string",
            "nullable": true
          },
          "pageNumber": {
            "type": "integer",
            "format": "int32"
          },
          "pageSize": {
            "type": "integer",
            "format": "int32"
          },
          "sortBy": {
            "type": "string",
            "nullable": true
          },
          "sortDescending": {
            "type": "boolean"
          }
        },
        "additionalProperties": false
      },
      "EmployeeRegistrationViewModel": {
        "type": "object",
        "properties": {
          "rlBand": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "proofName": {
            "type": "string",
            "nullable": true
          },
          "childrenPension": {
            "type": "string",
            "nullable": true
          },
          "widowPension": {
            "type": "string",
            "nullable": true
          },
          "employeeId": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "postAppliedFor": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "fullName": {
            "type": "string",
            "nullable": true
          },
          "motherName": {
            "type": "string",
            "nullable": true
          },
          "fatherOrHusbandName": {
            "type": "string",
            "nullable": true
          },
          "dateOfBirth": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "age": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "maritalStatus": {
            "type": "string",
            "nullable": true
          },
          "gender": {
            "type": "string",
            "nullable": true
          },
          "nationality": {
            "type": "string",
            "nullable": true
          },
          "religion": {
            "type": "string",
            "nullable": true
          },
          "weight": {
            "type": "string",
            "nullable": true
          },
          "caste": {
            "type": "string",
            "nullable": true
          },
          "region": {
            "type": "string",
            "nullable": true
          },
          "bloodGroup": {
            "type": "string",
            "nullable": true
          },
          "identityMark": {
            "type": "string",
            "nullable": true
          },
          "shiftType": {
            "type": "string",
            "nullable": true
          },
          "shiftOption": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "presentAddress": {
            "type": "string",
            "nullable": true
          },
          "permanentAddress": {
            "type": "string",
            "nullable": true
          },
          "aadharNo": {
            "type": "string",
            "nullable": true
          },
          "panCardNo": {
            "type": "string",
            "nullable": true
          },
          "pfUanNo": {
            "type": "string",
            "nullable": true
          },
          "workerLwfNo": {
            "type": "string",
            "nullable": true
          },
          "entryDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "payCode": {
            "type": "string",
            "nullable": true
          },
          "cardNo": {
            "type": "string",
            "nullable": true
          },
          "designation": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "department": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "company": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "location": {
            "type": "string",
            "nullable": true
          },
          "subDepartment": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "category": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "cadre": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "division": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "appointmentMonths": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "bankAccountNo": {
            "type": "string",
            "nullable": true
          },
          "bankName": {
            "type": "string",
            "nullable": true
          },
          "bankIfscCode": {
            "type": "string",
            "nullable": true
          },
          "bankBranch": {
            "type": "string",
            "nullable": true
          },
          "costCentre": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "transferFrom": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "transferTo": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "transferDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "reportingDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "subDivision": {
            "type": "string",
            "nullable": true
          },
          "salary": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "confirmDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "employmentStatus": {
            "type": "string",
            "nullable": true
          },
          "interviewDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "interviewedBy": {
            "type": "string",
            "nullable": true
          },
          "address": {
            "type": "string",
            "nullable": true
          },
          "referencePerson1": {
            "type": "string",
            "nullable": true
          },
          "referencePerson2": {
            "type": "string",
            "nullable": true
          },
          "relativeWorkingInCompany": {
            "type": "boolean",
            "nullable": true
          },
          "relativeName": {
            "type": "string",
            "nullable": true
          },
          "relativeRelationship": {
            "type": "string",
            "nullable": true
          },
          "esiInsuranceNo": {
            "type": "string",
            "nullable": true
          },
          "dispensary": {
            "type": "string",
            "nullable": true
          },
          "esiEmployerCode": {
            "type": "string",
            "nullable": true
          },
          "perticularOfFamily": {
            "type": "string",
            "nullable": true
          },
          "esiNomineeForPayment": {
            "type": "string",
            "nullable": true
          },
          "familyMemberResidingInsuredPerson": {
            "type": "string",
            "nullable": true
          },
          "esiLocalOffice": {
            "type": "string",
            "nullable": true
          },
          "pfAccountNo": {
            "type": "string",
            "nullable": true
          },
          "pfNominee": {
            "type": "string",
            "nullable": true
          },
          "pfSharePercent": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "gratuityNominee": {
            "type": "string",
            "nullable": true
          },
          "gratuitySharePercent": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "dateOfJoining": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "approvedBy": {
            "type": "string",
            "nullable": true
          },
          "totalExperienceYears": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "languagesKnown": {
            "type": "string",
            "nullable": true
          },
          "whatsappNo": {
            "type": "string",
            "nullable": true
          },
          "email": {
            "type": "string",
            "nullable": true
          },
          "phone1": {
            "type": "string",
            "nullable": true
          },
          "phone2": {
            "type": "string",
            "nullable": true
          },
          "qualification": {
            "type": "string",
            "nullable": true
          },
          "technicalQualification": {
            "type": "string",
            "nullable": true
          },
          "pincode": {
            "type": "string",
            "nullable": true
          },
          "state": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "district": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "individualBioData": {
            "type": "boolean",
            "nullable": true
          },
          "photoAttached": {
            "type": "boolean",
            "nullable": true
          },
          "numPhotos": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "applicationAttached": {
            "type": "boolean",
            "nullable": true
          },
          "contractAttached": {
            "type": "boolean",
            "nullable": true
          },
          "certificatesAttached": {
            "type": "boolean",
            "nullable": true
          },
          "joiningReportAttached": {
            "type": "boolean",
            "nullable": true
          },
          "nominationFormAttached": {
            "type": "boolean",
            "nullable": true
          },
          "proofOfAge": {
            "type": "boolean",
            "nullable": true
          },
          "sunHdPayEnabled": {
            "type": "boolean",
            "nullable": true
          },
          "nightRate": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "otRate": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "otCalcMethod": {
            "type": "string",
            "nullable": true
          },
          "rate": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "foodingEnabled": {
            "type": "boolean",
            "nullable": true
          },
          "overtimeEnabled": {
            "type": "boolean",
            "nullable": true
          },
          "employeeType": {
            "type": "string",
            "nullable": true
          },
          "wageCalculationType": {
            "type": "string",
            "nullable": true
          },
          "paymentType": {
            "type": "string",
            "nullable": true
          },
          "ctc": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "exgratia": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "subTotalCtc": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "salaryBonus": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "pfEmployer": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "esiEmployer": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "lwfEmployer": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "employerLiability": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "totalDeduction": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "attendanceIncentive": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "transportFacility": {
            "type": "boolean",
            "nullable": true
          },
          "routeNo": {
            "type": "string",
            "nullable": true
          },
          "pfEmployee": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "esiEmployee": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "lwfEmployee": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "actualCtc": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "fixedCtc": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "grossSalary": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "basicSalary": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "hra": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "conveyanceAllowance": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "otherAllowance": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "medicalAllowance": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "remarks": {
            "type": "string",
            "nullable": true
          },
          "employeeFamilyMembers": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/EmployeeFamilyMembers"
            },
            "nullable": true
          },
          "employeeExperiences": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/EmployeeExperience"
            },
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "Enquiry": {
        "required": [
          "customerName",
          "enquiryDate",
          "isConverted",
          "statusId"
        ],
        "type": "object",
        "properties": {
          "enquiryId": {
            "type": "integer",
            "format": "int32"
          },
          "customerName": {
            "maxLength": 150,
            "minLength": 2,
            "type": "string"
          },
          "customerEmail": {
            "maxLength": 150,
            "type": "string",
            "format": "email",
            "nullable": true
          },
          "customerPhone": {
            "maxLength": 50,
            "type": "string",
            "format": "tel",
            "nullable": true
          },
          "message": {
            "maxLength": 2000,
            "minLength": 10,
            "type": "string",
            "nullable": true
          },
          "categoryId": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "statusId": {
            "type": "integer",
            "format": "int32"
          },
          "enquiryType": {
            "maxLength": 100,
            "type": "string",
            "nullable": true
          },
          "isConverted": {
            "type": "boolean"
          },
          "enquiryDate": {
            "type": "string",
            "format": "date-time"
          },
          "followUpDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "feedback": {
            "maxLength": 500,
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "EnquiryCategory": {
        "required": [
          "categoryName",
          "isActive"
        ],
        "type": "object",
        "properties": {
          "categoryId": {
            "type": "integer",
            "format": "int32"
          },
          "categoryName": {
            "maxLength": 100,
            "minLength": 1,
            "type": "string"
          },
          "isActive": {
            "type": "boolean"
          }
        },
        "additionalProperties": false
      },
      "EnquiryFilter": {
        "type": "object",
        "properties": {
          "fromDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "toDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "categoryId": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "statusId": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "customerName": {
            "type": "string",
            "nullable": true
          },
          "contactNo": {
            "type": "string",
            "nullable": true
          },
          "sortBy": {
            "type": "string",
            "nullable": true
          },
          "sortDir": {
            "type": "string",
            "nullable": true
          },
          "page": {
            "maximum": 1000,
            "minimum": 1,
            "type": "integer",
            "format": "int32"
          },
          "pageSize": {
            "maximum": 200,
            "minimum": 1,
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "EnquiryStatus": {
        "required": [
          "isActive",
          "statusName"
        ],
        "type": "object",
        "properties": {
          "statusId": {
            "type": "integer",
            "format": "int32"
          },
          "statusName": {
            "maxLength": 100,
            "minLength": 1,
            "type": "string"
          },
          "isActive": {
            "type": "boolean"
          }
        },
        "additionalProperties": false
      },
      "EventAttributes": {
        "enum": [
          0,
          512,
          1024
        ],
        "type": "integer",
        "format": "int32"
      },
      "EventInfo": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "declaringType": {
            "$ref": "#/components/schemas/Type"
          },
          "reflectedType": {
            "$ref": "#/components/schemas/Type"
          },
          "module": {
            "$ref": "#/components/schemas/Module"
          },
          "customAttributes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeData"
            },
            "nullable": true,
            "readOnly": true
          },
          "isCollectible": {
            "type": "boolean",
            "readOnly": true
          },
          "metadataToken": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          },
          "memberType": {
            "$ref": "#/components/schemas/MemberTypes"
          },
          "attributes": {
            "$ref": "#/components/schemas/EventAttributes"
          },
          "isSpecialName": {
            "type": "boolean",
            "readOnly": true
          },
          "addMethod": {
            "$ref": "#/components/schemas/MethodInfo"
          },
          "removeMethod": {
            "$ref": "#/components/schemas/MethodInfo"
          },
          "raiseMethod": {
            "$ref": "#/components/schemas/MethodInfo"
          },
          "isMulticast": {
            "type": "boolean",
            "readOnly": true
          },
          "eventHandlerType": {
            "$ref": "#/components/schemas/Type"
          }
        },
        "additionalProperties": false
      },
      "Exception": {
        "type": "object",
        "properties": {
          "targetSite": {
            "$ref": "#/components/schemas/MethodBase"
          },
          "message": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "data": {
            "type": "object",
            "additionalProperties": { },
            "nullable": true,
            "readOnly": true
          },
          "innerException": {
            "$ref": "#/components/schemas/Exception"
          },
          "helpLink": {
            "type": "string",
            "nullable": true
          },
          "source": {
            "type": "string",
            "nullable": true
          },
          "hResult": {
            "type": "integer",
            "format": "int32"
          },
          "stackTrace": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          }
        },
        "additionalProperties": false
      },
      "ExitParking": {
        "type": "object",
        "properties": {
          "parkId": {
            "type": "integer",
            "format": "int32"
          },
          "outTime": {
            "type": "string",
            "format": "date-time"
          },
          "extraCharge": {
            "type": "number",
            "format": "double"
          }
        },
        "additionalProperties": false
      },
      "FieldAttributes": {
        "enum": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          16,
          32,
          64,
          128,
          256,
          512,
          1024,
          4096,
          8192,
          32768,
          38144
        ],
        "type": "integer",
        "format": "int32"
      },
      "FieldInfo": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "declaringType": {
            "$ref": "#/components/schemas/Type"
          },
          "reflectedType": {
            "$ref": "#/components/schemas/Type"
          },
          "module": {
            "$ref": "#/components/schemas/Module"
          },
          "customAttributes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeData"
            },
            "nullable": true,
            "readOnly": true
          },
          "isCollectible": {
            "type": "boolean",
            "readOnly": true
          },
          "metadataToken": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          },
          "memberType": {
            "$ref": "#/components/schemas/MemberTypes"
          },
          "attributes": {
            "$ref": "#/components/schemas/FieldAttributes"
          },
          "fieldType": {
            "$ref": "#/components/schemas/Type"
          },
          "isInitOnly": {
            "type": "boolean",
            "readOnly": true
          },
          "isLiteral": {
            "type": "boolean",
            "readOnly": true
          },
          "isNotSerialized": {
            "type": "boolean",
            "readOnly": true,
            "deprecated": true
          },
          "isPinvokeImpl": {
            "type": "boolean",
            "readOnly": true
          },
          "isSpecialName": {
            "type": "boolean",
            "readOnly": true
          },
          "isStatic": {
            "type": "boolean",
            "readOnly": true
          },
          "isAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isFamily": {
            "type": "boolean",
            "readOnly": true
          },
          "isFamilyAndAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isFamilyOrAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isPrivate": {
            "type": "boolean",
            "readOnly": true
          },
          "isPublic": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecurityCritical": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecuritySafeCritical": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecurityTransparent": {
            "type": "boolean",
            "readOnly": true
          },
          "fieldHandle": {
            "$ref": "#/components/schemas/RuntimeFieldHandle"
          }
        },
        "additionalProperties": false
      },
      "GenericParameterAttributes": {
        "enum": [
          0,
          1,
          2,
          3,
          4,
          8,
          16,
          28
        ],
        "type": "integer",
        "format": "int32"
      },
      "GetVBuildings": {
        "type": "object",
        "properties": {
          "buildingId": {
            "type": "integer",
            "format": "int32"
          },
          "siteId": {
            "type": "integer",
            "format": "int32"
          },
          "buildingName": {
            "type": "string",
            "nullable": true
          },
          "buildingManagerName": {
            "type": "string",
            "nullable": true
          },
          "contactNo": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "GetVFloors": {
        "type": "object",
        "properties": {
          "floorId": {
            "type": "integer",
            "format": "int32"
          },
          "buildingId": {
            "type": "integer",
            "format": "int32"
          },
          "floorNo": {
            "type": "string",
            "nullable": true
          },
          "isOperational": {
            "type": "boolean"
          },
          "totalParkingSpots": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "GetVParkings": {
        "type": "object",
        "properties": {
          "parkId": {
            "type": "integer",
            "format": "int32"
          },
          "floorId": {
            "type": "integer",
            "format": "int32"
          },
          "custName": {
            "type": "string",
            "nullable": true
          },
          "custMobileNo": {
            "type": "string",
            "nullable": true
          },
          "vehicleNo": {
            "type": "string",
            "nullable": true
          },
          "parkDate": {
            "type": "string",
            "format": "date-time"
          },
          "parkSpotNo": {
            "type": "integer",
            "format": "int32"
          },
          "inTime": {
            "type": "string",
            "format": "date-time"
          },
          "outTime": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "amount": {
            "type": "number",
            "format": "double"
          },
          "extraCharge": {
            "type": "number",
            "format": "double"
          },
          "parkingNo": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "GetVSiteMasterView": {
        "type": "object",
        "properties": {
          "siteId": {
            "type": "integer",
            "format": "int32"
          },
          "clientId": {
            "type": "integer",
            "format": "int32"
          },
          "siteName": {
            "type": "string",
            "nullable": true
          },
          "siteCity": {
            "type": "string",
            "nullable": true
          },
          "siteAddress": {
            "type": "string",
            "nullable": true
          },
          "sitePinCode": {
            "type": "string",
            "nullable": true
          },
          "totalBuildings": {
            "type": "integer",
            "format": "int32"
          },
          "createdDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "getVBuildingss": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/GetVBuildings"
            },
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "GetWClients": {
        "type": "object",
        "properties": {
          "clientId": {
            "type": "integer",
            "format": "int32"
          },
          "clientName": {
            "type": "string",
            "nullable": true
          },
          "businessName": {
            "type": "string",
            "nullable": true
          },
          "contactPerson": {
            "type": "string",
            "nullable": true
          },
          "contactNo": {
            "type": "string",
            "nullable": true
          },
          "altContactNo": {
            "type": "string",
            "nullable": true
          },
          "email": {
            "type": "string",
            "nullable": true
          },
          "createdDate": {
            "type": "string",
            "format": "date-time"
          },
          "logo": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "GoalView": {
        "type": "object",
        "properties": {
          "goalId": {
            "type": "integer",
            "format": "int32"
          },
          "goalName": {
            "type": "string",
            "nullable": true
          },
          "description": {
            "type": "string",
            "nullable": true
          },
          "startDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "endDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "isAchieved": {
            "type": "boolean",
            "nullable": true
          },
          "userId": {
            "type": "integer",
            "format": "int32"
          },
          "milestones": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/MilestoneView"
            },
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "GoalViewList": {
        "type": "object",
        "properties": {
          "goalId": {
            "type": "integer",
            "format": "int32"
          },
          "goalName": {
            "type": "string",
            "nullable": true
          },
          "description": {
            "type": "string",
            "nullable": true
          },
          "startDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "endDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "isAchieved": {
            "type": "boolean",
            "nullable": true
          },
          "userId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "ICustomAttributeProvider": {
        "type": "object",
        "additionalProperties": false
      },
      "IntPtr": {
        "type": "object",
        "additionalProperties": false
      },
      "JWTLoginRefreshModel": {
        "type": "object",
        "properties": {
          "emailId": {
            "type": "string",
            "nullable": true
          },
          "token": {
            "type": "string",
            "nullable": true
          },
          "refreshToken": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "LayoutKind": {
        "enum": [
          0,
          2,
          3
        ],
        "type": "integer",
        "format": "int32"
      },
      "LeaveEmp": {
        "required": [
          "contactNo",
          "deptName",
          "designation",
          "email",
          "empName",
          "password",
          "userName"
        ],
        "type": "object",
        "properties": {
          "empId": {
            "type": "integer",
            "format": "int32"
          },
          "empName": {
            "minLength": 1,
            "type": "string"
          },
          "contactNo": {
            "maxLength": 10,
            "minLength": 1,
            "type": "string"
          },
          "email": {
            "minLength": 1,
            "type": "string"
          },
          "deptName": {
            "minLength": 1,
            "type": "string"
          },
          "designation": {
            "minLength": 1,
            "type": "string"
          },
          "createdDate": {
            "type": "string",
            "format": "date-time"
          },
          "userName": {
            "minLength": 1,
            "type": "string"
          },
          "password": {
            "minLength": 1,
            "type": "string"
          },
          "sickLeaveBalance": {
            "type": "integer",
            "format": "int32"
          },
          "paidLeaveBalance": {
            "type": "integer",
            "format": "int32"
          },
          "role": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "LeaveEmpBalance": {
        "required": [
          "count",
          "empId",
          "leaveType",
          "updateBy",
          "updatedDate"
        ],
        "type": "object",
        "properties": {
          "balanceId": {
            "type": "integer",
            "format": "int32"
          },
          "empId": {
            "type": "integer",
            "format": "int32"
          },
          "updatedDate": {
            "type": "string",
            "format": "date-time"
          },
          "count": {
            "type": "integer",
            "format": "int32"
          },
          "updateBy": {
            "type": "integer",
            "format": "int32"
          },
          "leaveType": {
            "minLength": 1,
            "type": "string"
          }
        },
        "additionalProperties": false
      },
      "LeaveEmpRequest": {
        "required": [
          "empId",
          "fromDate",
          "leaveDate",
          "leaveType",
          "toDate"
        ],
        "type": "object",
        "properties": {
          "leaveId": {
            "type": "integer",
            "format": "int32"
          },
          "empId": {
            "type": "integer",
            "format": "int32"
          },
          "leaveDate": {
            "type": "string",
            "format": "date-time"
          },
          "fromDate": {
            "type": "string",
            "format": "date-time"
          },
          "toDate": {
            "type": "string",
            "format": "date-time"
          },
          "reason": {
            "type": "string",
            "nullable": true
          },
          "leaveType": {
            "minLength": 1,
            "type": "string"
          }
        },
        "additionalProperties": false
      },
      "LoginRequest": {
        "type": "object",
        "properties": {
          "email": {
            "type": "string",
            "nullable": true
          },
          "password": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "LoginRequestModel": {
        "required": [
          "password",
          "userName"
        ],
        "type": "object",
        "properties": {
          "userName": {
            "minLength": 1,
            "type": "string"
          },
          "password": {
            "minLength": 1,
            "type": "string"
          }
        },
        "additionalProperties": false
      },
      "LoginUser": {
        "type": "object",
        "properties": {
          "userName": {
            "type": "string",
            "nullable": true
          },
          "password": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "MemberInfo": {
        "type": "object",
        "properties": {
          "memberType": {
            "$ref": "#/components/schemas/MemberTypes"
          },
          "name": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "declaringType": {
            "$ref": "#/components/schemas/Type"
          },
          "reflectedType": {
            "$ref": "#/components/schemas/Type"
          },
          "module": {
            "$ref": "#/components/schemas/Module"
          },
          "customAttributes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeData"
            },
            "nullable": true,
            "readOnly": true
          },
          "isCollectible": {
            "type": "boolean",
            "readOnly": true
          },
          "metadataToken": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          }
        },
        "additionalProperties": false
      },
      "MemberTypes": {
        "enum": [
          1,
          2,
          4,
          8,
          16,
          32,
          64,
          128,
          191
        ],
        "type": "integer",
        "format": "int32"
      },
      "MethodAttributes": {
        "enum": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          16,
          32,
          64,
          128,
          256,
          512,
          1024,
          2048,
          4096,
          8192,
          16384,
          32768,
          53248
        ],
        "type": "integer",
        "format": "int32"
      },
      "MethodBase": {
        "type": "object",
        "properties": {
          "memberType": {
            "$ref": "#/components/schemas/MemberTypes"
          },
          "name": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "declaringType": {
            "$ref": "#/components/schemas/Type"
          },
          "reflectedType": {
            "$ref": "#/components/schemas/Type"
          },
          "module": {
            "$ref": "#/components/schemas/Module"
          },
          "customAttributes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeData"
            },
            "nullable": true,
            "readOnly": true
          },
          "isCollectible": {
            "type": "boolean",
            "readOnly": true
          },
          "metadataToken": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          },
          "attributes": {
            "$ref": "#/components/schemas/MethodAttributes"
          },
          "methodImplementationFlags": {
            "$ref": "#/components/schemas/MethodImplAttributes"
          },
          "callingConvention": {
            "$ref": "#/components/schemas/CallingConventions"
          },
          "isAbstract": {
            "type": "boolean",
            "readOnly": true
          },
          "isConstructor": {
            "type": "boolean",
            "readOnly": true
          },
          "isFinal": {
            "type": "boolean",
            "readOnly": true
          },
          "isHideBySig": {
            "type": "boolean",
            "readOnly": true
          },
          "isSpecialName": {
            "type": "boolean",
            "readOnly": true
          },
          "isStatic": {
            "type": "boolean",
            "readOnly": true
          },
          "isVirtual": {
            "type": "boolean",
            "readOnly": true
          },
          "isAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isFamily": {
            "type": "boolean",
            "readOnly": true
          },
          "isFamilyAndAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isFamilyOrAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isPrivate": {
            "type": "boolean",
            "readOnly": true
          },
          "isPublic": {
            "type": "boolean",
            "readOnly": true
          },
          "isConstructedGenericMethod": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericMethod": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericMethodDefinition": {
            "type": "boolean",
            "readOnly": true
          },
          "containsGenericParameters": {
            "type": "boolean",
            "readOnly": true
          },
          "methodHandle": {
            "$ref": "#/components/schemas/RuntimeMethodHandle"
          },
          "isSecurityCritical": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecuritySafeCritical": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecurityTransparent": {
            "type": "boolean",
            "readOnly": true
          }
        },
        "additionalProperties": false
      },
      "MethodImplAttributes": {
        "enum": [
          0,
          1,
          2,
          3,
          4,
          8,
          16,
          32,
          64,
          128,
          256,
          512,
          4096,
          65535
        ],
        "type": "integer",
        "format": "int32"
      },
      "MethodInfo": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "declaringType": {
            "$ref": "#/components/schemas/Type"
          },
          "reflectedType": {
            "$ref": "#/components/schemas/Type"
          },
          "module": {
            "$ref": "#/components/schemas/Module"
          },
          "customAttributes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeData"
            },
            "nullable": true,
            "readOnly": true
          },
          "isCollectible": {
            "type": "boolean",
            "readOnly": true
          },
          "metadataToken": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          },
          "attributes": {
            "$ref": "#/components/schemas/MethodAttributes"
          },
          "methodImplementationFlags": {
            "$ref": "#/components/schemas/MethodImplAttributes"
          },
          "callingConvention": {
            "$ref": "#/components/schemas/CallingConventions"
          },
          "isAbstract": {
            "type": "boolean",
            "readOnly": true
          },
          "isConstructor": {
            "type": "boolean",
            "readOnly": true
          },
          "isFinal": {
            "type": "boolean",
            "readOnly": true
          },
          "isHideBySig": {
            "type": "boolean",
            "readOnly": true
          },
          "isSpecialName": {
            "type": "boolean",
            "readOnly": true
          },
          "isStatic": {
            "type": "boolean",
            "readOnly": true
          },
          "isVirtual": {
            "type": "boolean",
            "readOnly": true
          },
          "isAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isFamily": {
            "type": "boolean",
            "readOnly": true
          },
          "isFamilyAndAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isFamilyOrAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isPrivate": {
            "type": "boolean",
            "readOnly": true
          },
          "isPublic": {
            "type": "boolean",
            "readOnly": true
          },
          "isConstructedGenericMethod": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericMethod": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericMethodDefinition": {
            "type": "boolean",
            "readOnly": true
          },
          "containsGenericParameters": {
            "type": "boolean",
            "readOnly": true
          },
          "methodHandle": {
            "$ref": "#/components/schemas/RuntimeMethodHandle"
          },
          "isSecurityCritical": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecuritySafeCritical": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecurityTransparent": {
            "type": "boolean",
            "readOnly": true
          },
          "memberType": {
            "$ref": "#/components/schemas/MemberTypes"
          },
          "returnParameter": {
            "$ref": "#/components/schemas/ParameterInfo"
          },
          "returnType": {
            "$ref": "#/components/schemas/Type"
          },
          "returnTypeCustomAttributes": {
            "$ref": "#/components/schemas/ICustomAttributeProvider"
          }
        },
        "additionalProperties": false
      },
      "MilestoneView": {
        "type": "object",
        "properties": {
          "milestoneId": {
            "type": "integer",
            "format": "int32"
          },
          "milestoneName": {
            "type": "string",
            "nullable": true
          },
          "description": {
            "type": "string",
            "nullable": true
          },
          "targetDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "isCompleted": {
            "type": "boolean",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "Module": {
        "type": "object",
        "properties": {
          "assembly": {
            "$ref": "#/components/schemas/Assembly"
          },
          "fullyQualifiedName": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "name": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "mdStreamVersion": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          },
          "moduleVersionId": {
            "type": "string",
            "format": "uuid",
            "readOnly": true
          },
          "scopeName": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "moduleHandle": {
            "$ref": "#/components/schemas/ModuleHandle"
          },
          "customAttributes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeData"
            },
            "nullable": true,
            "readOnly": true
          },
          "metadataToken": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          }
        },
        "additionalProperties": false
      },
      "ModuleHandle": {
        "type": "object",
        "properties": {
          "mdStreamVersion": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          }
        },
        "additionalProperties": false
      },
      "ParameterAttributes": {
        "enum": [
          0,
          1,
          2,
          4,
          8,
          16,
          4096,
          8192,
          16384,
          32768,
          61440
        ],
        "type": "integer",
        "format": "int32"
      },
      "ParameterInfo": {
        "type": "object",
        "properties": {
          "attributes": {
            "$ref": "#/components/schemas/ParameterAttributes"
          },
          "member": {
            "$ref": "#/components/schemas/MemberInfo"
          },
          "name": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "parameterType": {
            "$ref": "#/components/schemas/Type"
          },
          "position": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          },
          "isIn": {
            "type": "boolean",
            "readOnly": true
          },
          "isLcid": {
            "type": "boolean",
            "readOnly": true
          },
          "isOptional": {
            "type": "boolean",
            "readOnly": true
          },
          "isOut": {
            "type": "boolean",
            "readOnly": true
          },
          "isRetval": {
            "type": "boolean",
            "readOnly": true
          },
          "defaultValue": {
            "nullable": true,
            "readOnly": true
          },
          "rawDefaultValue": {
            "nullable": true,
            "readOnly": true
          },
          "hasDefaultValue": {
            "type": "boolean",
            "readOnly": true
          },
          "customAttributes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeData"
            },
            "nullable": true,
            "readOnly": true
          },
          "metadataToken": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          }
        },
        "additionalProperties": false
      },
      "ProductRequest": {
        "type": "object",
        "properties": {
          "product": {
            "$ref": "#/components/schemas/eComproductTbl"
          },
          "images": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/eComproductImagesTbl"
            },
            "nullable": true
          },
          "properties": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/eComproductProperties"
            },
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "ProjectDashboard": {
        "type": "object",
        "properties": {
          "totalDraft": {
            "type": "integer",
            "format": "int32"
          },
          "totalActive": {
            "type": "integer",
            "format": "int32"
          },
          "totalUsers": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "ProjectSubmission": {
        "required": [
          "contactNo",
          "course",
          "department",
          "emailId",
          "endDate",
          "projectTitle",
          "startDate",
          "studentName",
          "technologies",
          "userId"
        ],
        "type": "object",
        "properties": {
          "submissionId": {
            "type": "integer",
            "format": "int32"
          },
          "studentName": {
            "maxLength": 255,
            "minLength": 1,
            "type": "string"
          },
          "contactNo": {
            "maxLength": 10,
            "minLength": 10,
            "type": "string"
          },
          "emailId": {
            "maxLength": 255,
            "minLength": 1,
            "type": "string",
            "format": "email"
          },
          "status": {
            "type": "string",
            "nullable": true
          },
          "collegeName": {
            "type": "string",
            "nullable": true
          },
          "liveUrl": {
            "type": "string",
            "nullable": true
          },
          "projectTitle": {
            "maxLength": 255,
            "minLength": 1,
            "type": "string"
          },
          "startDate": {
            "type": "string",
            "format": "date-time"
          },
          "endDate": {
            "type": "string",
            "format": "date-time"
          },
          "department": {
            "maxLength": 100,
            "minLength": 1,
            "type": "string"
          },
          "course": {
            "maxLength": 100,
            "minLength": 1,
            "type": "string"
          },
          "technologies": {
            "maxLength": 255,
            "minLength": 1,
            "type": "string"
          },
          "isGroupProject": {
            "type": "boolean"
          },
          "groupMembers": {
            "maxLength": 500,
            "type": "string",
            "nullable": true
          },
          "isSynopsisSubmitted": {
            "type": "boolean"
          },
          "dateOfSubmission": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "projectDescription": {
            "maxLength": 1000,
            "type": "string",
            "nullable": true
          },
          "gitHubUrl": {
            "type": "string",
            "nullable": true
          },
          "userId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "PropertyAttributes": {
        "enum": [
          0,
          512,
          1024,
          4096,
          8192,
          16384,
          32768,
          62464
        ],
        "type": "integer",
        "format": "int32"
      },
      "PropertyInfo": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "declaringType": {
            "$ref": "#/components/schemas/Type"
          },
          "reflectedType": {
            "$ref": "#/components/schemas/Type"
          },
          "module": {
            "$ref": "#/components/schemas/Module"
          },
          "customAttributes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeData"
            },
            "nullable": true,
            "readOnly": true
          },
          "isCollectible": {
            "type": "boolean",
            "readOnly": true
          },
          "metadataToken": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          },
          "memberType": {
            "$ref": "#/components/schemas/MemberTypes"
          },
          "propertyType": {
            "$ref": "#/components/schemas/Type"
          },
          "attributes": {
            "$ref": "#/components/schemas/PropertyAttributes"
          },
          "isSpecialName": {
            "type": "boolean",
            "readOnly": true
          },
          "canRead": {
            "type": "boolean",
            "readOnly": true
          },
          "canWrite": {
            "type": "boolean",
            "readOnly": true
          },
          "getMethod": {
            "$ref": "#/components/schemas/MethodInfo"
          },
          "setMethod": {
            "$ref": "#/components/schemas/MethodInfo"
          }
        },
        "additionalProperties": false
      },
      "Reminder": {
        "required": [
          "reminderDateTime",
          "title"
        ],
        "type": "object",
        "properties": {
          "reminderId": {
            "type": "integer",
            "format": "int32"
          },
          "title": {
            "maxLength": 255,
            "minLength": 0,
            "type": "string"
          },
          "description": {
            "type": "string",
            "nullable": true
          },
          "reminderDateTime": {
            "type": "string",
            "format": "date-time"
          },
          "isAcknowledged": {
            "type": "boolean"
          },
          "userId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "RuntimeFieldHandle": {
        "type": "object",
        "properties": {
          "value": {
            "$ref": "#/components/schemas/IntPtr"
          }
        },
        "additionalProperties": false
      },
      "RuntimeMethodHandle": {
        "type": "object",
        "properties": {
          "value": {
            "$ref": "#/components/schemas/IntPtr"
          }
        },
        "additionalProperties": false
      },
      "RuntimeTypeHandle": {
        "type": "object",
        "properties": {
          "value": {
            "$ref": "#/components/schemas/IntPtr"
          }
        },
        "additionalProperties": false
      },
      "SecurityRuleSet": {
        "enum": [
          0,
          1,
          2
        ],
        "type": "integer",
        "format": "int32"
      },
      "StructLayoutAttribute": {
        "type": "object",
        "properties": {
          "typeId": {
            "nullable": true,
            "readOnly": true
          },
          "value": {
            "$ref": "#/components/schemas/LayoutKind"
          }
        },
        "additionalProperties": false
      },
      "StudentFee": {
        "required": [
          "batchId",
          "contactNo",
          "studentName",
          "totalFees"
        ],
        "type": "object",
        "properties": {
          "enrollmentId": {
            "type": "integer",
            "format": "int32"
          },
          "studentName": {
            "maxLength": 100,
            "minLength": 0,
            "type": "string"
          },
          "contactNo": {
            "minLength": 1,
            "pattern": "^\\d{10}$",
            "type": "string"
          },
          "totalFees": {
            "minimum": 1,
            "type": "number",
            "format": "double"
          },
          "emi1": {
            "minimum": 0,
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "emi2": {
            "minimum": 0,
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "emi3": {
            "minimum": 0,
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "totalReceived": {
            "minimum": 0,
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "status": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string",
            "nullable": true
          },
          "isSoftDelete": {
            "type": "boolean"
          },
          "batchId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "StudentFeeDto": {
        "type": "object",
        "properties": {
          "enrollmentId": {
            "type": "integer",
            "format": "int32"
          },
          "studentName": {
            "type": "string",
            "nullable": true
          },
          "contactNo": {
            "type": "string",
            "nullable": true
          },
          "totalFees": {
            "type": "number",
            "format": "double"
          },
          "emi1": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "emi2": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "emi3": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "totalReceived": {
            "type": "number",
            "format": "double",
            "nullable": true
          },
          "status": {
            "type": "string",
            "nullable": true
          },
          "batchId": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "batchName": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "Studentfilterdto": {
        "type": "object",
        "properties": {
          "batchid": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          },
          "status": {
            "type": "string",
            "nullable": true
          },
          "search": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "SubmitSurveyRequest": {
        "type": "object",
        "properties": {
          "surveyId": {
            "type": "integer",
            "format": "int32"
          },
          "respondentIdentifier": {
            "type": "string",
            "nullable": true
          },
          "answers": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/AnswerDto"
            },
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "Survey": {
        "required": [
          "surveyTitle",
          "userId"
        ],
        "type": "object",
        "properties": {
          "surveyId": {
            "type": "integer",
            "format": "int32"
          },
          "userId": {
            "type": "integer",
            "format": "int32"
          },
          "surveyTitle": {
            "maxLength": 255,
            "minLength": 1,
            "type": "string"
          },
          "surveyDescription": {
            "type": "string",
            "nullable": true
          },
          "createdOn": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "endDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "isActive": {
            "type": "boolean",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "SurveyQuestion": {
        "required": [
          "questionText",
          "surveyId"
        ],
        "type": "object",
        "properties": {
          "questionId": {
            "type": "integer",
            "format": "int32"
          },
          "surveyId": {
            "type": "integer",
            "format": "int32"
          },
          "questionText": {
            "minLength": 1,
            "type": "string"
          },
          "displayOrder": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "SurveyQuestionOption": {
        "required": [
          "optionText",
          "questionId"
        ],
        "type": "object",
        "properties": {
          "optionId": {
            "type": "integer",
            "format": "int32"
          },
          "questionId": {
            "type": "integer",
            "format": "int32"
          },
          "optionText": {
            "maxLength": 255,
            "minLength": 1,
            "type": "string"
          },
          "displayOrder": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "Task": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          },
          "exception": {
            "$ref": "#/components/schemas/AggregateException"
          },
          "status": {
            "$ref": "#/components/schemas/TaskStatus"
          },
          "isCanceled": {
            "type": "boolean",
            "readOnly": true
          },
          "isCompleted": {
            "type": "boolean",
            "readOnly": true
          },
          "isCompletedSuccessfully": {
            "type": "boolean",
            "readOnly": true
          },
          "creationOptions": {
            "$ref": "#/components/schemas/TaskCreationOptions"
          },
          "asyncState": {
            "nullable": true,
            "readOnly": true
          },
          "isFaulted": {
            "type": "boolean",
            "readOnly": true
          }
        },
        "additionalProperties": false
      },
      "TaskCompletionDto": {
        "type": "object",
        "properties": {
          "trackerId": {
            "type": "integer",
            "format": "int32"
          },
          "taskId": {
            "type": "integer",
            "format": "int32"
          },
          "completionDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "TaskCreationOptions": {
        "enum": [
          0,
          1,
          2,
          4,
          8,
          16,
          64
        ],
        "type": "integer",
        "format": "int32"
      },
      "TaskModel": {
        "required": [
          "frequency",
          "taskName"
        ],
        "type": "object",
        "properties": {
          "taskId": {
            "type": "integer",
            "format": "int32"
          },
          "taskName": {
            "maxLength": 255,
            "minLength": 0,
            "type": "string"
          },
          "description": {
            "type": "string",
            "nullable": true
          },
          "frequency": {
            "minLength": 1,
            "pattern": "^(Daily|Weekly|Monthly)$",
            "type": "string"
          },
          "createdDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "startDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "dueDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "isCompleted": {
            "type": "boolean",
            "nullable": true
          },
          "userId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "TaskStatus": {
        "enum": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        "type": "integer",
        "format": "int32"
      },
      "TaskView": {
        "type": "object",
        "properties": {
          "taskId": {
            "type": "integer",
            "format": "int32"
          },
          "taskName": {
            "type": "string",
            "nullable": true
          },
          "frequency": {
            "type": "string",
            "nullable": true
          },
          "createdDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "dueDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "isCompleted": {
            "type": "boolean",
            "nullable": true
          },
          "userId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "Type": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "customAttributes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeData"
            },
            "nullable": true,
            "readOnly": true
          },
          "isCollectible": {
            "type": "boolean",
            "readOnly": true
          },
          "metadataToken": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          },
          "isInterface": {
            "type": "boolean",
            "readOnly": true
          },
          "memberType": {
            "$ref": "#/components/schemas/MemberTypes"
          },
          "namespace": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "assemblyQualifiedName": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "fullName": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "assembly": {
            "$ref": "#/components/schemas/Assembly"
          },
          "module": {
            "$ref": "#/components/schemas/Module"
          },
          "isNested": {
            "type": "boolean",
            "readOnly": true
          },
          "declaringType": {
            "$ref": "#/components/schemas/Type"
          },
          "declaringMethod": {
            "$ref": "#/components/schemas/MethodBase"
          },
          "reflectedType": {
            "$ref": "#/components/schemas/Type"
          },
          "underlyingSystemType": {
            "$ref": "#/components/schemas/Type"
          },
          "isTypeDefinition": {
            "type": "boolean",
            "readOnly": true
          },
          "isArray": {
            "type": "boolean",
            "readOnly": true
          },
          "isByRef": {
            "type": "boolean",
            "readOnly": true
          },
          "isPointer": {
            "type": "boolean",
            "readOnly": true
          },
          "isConstructedGenericType": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericParameter": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericTypeParameter": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericMethodParameter": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericType": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericTypeDefinition": {
            "type": "boolean",
            "readOnly": true
          },
          "isSZArray": {
            "type": "boolean",
            "readOnly": true
          },
          "isVariableBoundArray": {
            "type": "boolean",
            "readOnly": true
          },
          "isByRefLike": {
            "type": "boolean",
            "readOnly": true
          },
          "isFunctionPointer": {
            "type": "boolean",
            "readOnly": true
          },
          "isUnmanagedFunctionPointer": {
            "type": "boolean",
            "readOnly": true
          },
          "hasElementType": {
            "type": "boolean",
            "readOnly": true
          },
          "genericTypeArguments": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/Type"
            },
            "nullable": true,
            "readOnly": true
          },
          "genericParameterPosition": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          },
          "genericParameterAttributes": {
            "$ref": "#/components/schemas/GenericParameterAttributes"
          },
          "attributes": {
            "$ref": "#/components/schemas/TypeAttributes"
          },
          "isAbstract": {
            "type": "boolean",
            "readOnly": true
          },
          "isImport": {
            "type": "boolean",
            "readOnly": true
          },
          "isSealed": {
            "type": "boolean",
            "readOnly": true
          },
          "isSpecialName": {
            "type": "boolean",
            "readOnly": true
          },
          "isClass": {
            "type": "boolean",
            "readOnly": true
          },
          "isNestedAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isNestedFamANDAssem": {
            "type": "boolean",
            "readOnly": true
          },
          "isNestedFamily": {
            "type": "boolean",
            "readOnly": true
          },
          "isNestedFamORAssem": {
            "type": "boolean",
            "readOnly": true
          },
          "isNestedPrivate": {
            "type": "boolean",
            "readOnly": true
          },
          "isNestedPublic": {
            "type": "boolean",
            "readOnly": true
          },
          "isNotPublic": {
            "type": "boolean",
            "readOnly": true
          },
          "isPublic": {
            "type": "boolean",
            "readOnly": true
          },
          "isAutoLayout": {
            "type": "boolean",
            "readOnly": true
          },
          "isExplicitLayout": {
            "type": "boolean",
            "readOnly": true
          },
          "isLayoutSequential": {
            "type": "boolean",
            "readOnly": true
          },
          "isAnsiClass": {
            "type": "boolean",
            "readOnly": true
          },
          "isAutoClass": {
            "type": "boolean",
            "readOnly": true
          },
          "isUnicodeClass": {
            "type": "boolean",
            "readOnly": true
          },
          "isCOMObject": {
            "type": "boolean",
            "readOnly": true
          },
          "isContextful": {
            "type": "boolean",
            "readOnly": true
          },
          "isEnum": {
            "type": "boolean",
            "readOnly": true
          },
          "isMarshalByRef": {
            "type": "boolean",
            "readOnly": true
          },
          "isPrimitive": {
            "type": "boolean",
            "readOnly": true
          },
          "isValueType": {
            "type": "boolean",
            "readOnly": true
          },
          "isSignatureType": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecurityCritical": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecuritySafeCritical": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecurityTransparent": {
            "type": "boolean",
            "readOnly": true
          },
          "structLayoutAttribute": {
            "$ref": "#/components/schemas/StructLayoutAttribute"
          },
          "typeInitializer": {
            "$ref": "#/components/schemas/ConstructorInfo"
          },
          "typeHandle": {
            "$ref": "#/components/schemas/RuntimeTypeHandle"
          },
          "guid": {
            "type": "string",
            "format": "uuid",
            "readOnly": true
          },
          "baseType": {
            "$ref": "#/components/schemas/Type"
          },
          "isSerializable": {
            "type": "boolean",
            "readOnly": true,
            "deprecated": true
          },
          "containsGenericParameters": {
            "type": "boolean",
            "readOnly": true
          },
          "isVisible": {
            "type": "boolean",
            "readOnly": true
          }
        },
        "additionalProperties": false
      },
      "TypeAttributes": {
        "enum": [
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          16,
          24,
          32,
          128,
          256,
          1024,
          2048,
          4096,
          8192,
          16384,
          65536,
          131072,
          196608,
          262144,
          264192,
          1048576,
          12582912
        ],
        "type": "integer",
        "format": "int32"
      },
      "TypeInfo": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "customAttributes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CustomAttributeData"
            },
            "nullable": true,
            "readOnly": true
          },
          "isCollectible": {
            "type": "boolean",
            "readOnly": true
          },
          "metadataToken": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          },
          "isInterface": {
            "type": "boolean",
            "readOnly": true
          },
          "memberType": {
            "$ref": "#/components/schemas/MemberTypes"
          },
          "namespace": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "assemblyQualifiedName": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "fullName": {
            "type": "string",
            "nullable": true,
            "readOnly": true
          },
          "assembly": {
            "$ref": "#/components/schemas/Assembly"
          },
          "module": {
            "$ref": "#/components/schemas/Module"
          },
          "isNested": {
            "type": "boolean",
            "readOnly": true
          },
          "declaringType": {
            "$ref": "#/components/schemas/Type"
          },
          "declaringMethod": {
            "$ref": "#/components/schemas/MethodBase"
          },
          "reflectedType": {
            "$ref": "#/components/schemas/Type"
          },
          "underlyingSystemType": {
            "$ref": "#/components/schemas/Type"
          },
          "isTypeDefinition": {
            "type": "boolean",
            "readOnly": true
          },
          "isArray": {
            "type": "boolean",
            "readOnly": true
          },
          "isByRef": {
            "type": "boolean",
            "readOnly": true
          },
          "isPointer": {
            "type": "boolean",
            "readOnly": true
          },
          "isConstructedGenericType": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericParameter": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericTypeParameter": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericMethodParameter": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericType": {
            "type": "boolean",
            "readOnly": true
          },
          "isGenericTypeDefinition": {
            "type": "boolean",
            "readOnly": true
          },
          "isSZArray": {
            "type": "boolean",
            "readOnly": true
          },
          "isVariableBoundArray": {
            "type": "boolean",
            "readOnly": true
          },
          "isByRefLike": {
            "type": "boolean",
            "readOnly": true
          },
          "isFunctionPointer": {
            "type": "boolean",
            "readOnly": true
          },
          "isUnmanagedFunctionPointer": {
            "type": "boolean",
            "readOnly": true
          },
          "hasElementType": {
            "type": "boolean",
            "readOnly": true
          },
          "genericTypeArguments": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/Type"
            },
            "nullable": true,
            "readOnly": true
          },
          "genericParameterPosition": {
            "type": "integer",
            "format": "int32",
            "readOnly": true
          },
          "genericParameterAttributes": {
            "$ref": "#/components/schemas/GenericParameterAttributes"
          },
          "attributes": {
            "$ref": "#/components/schemas/TypeAttributes"
          },
          "isAbstract": {
            "type": "boolean",
            "readOnly": true
          },
          "isImport": {
            "type": "boolean",
            "readOnly": true
          },
          "isSealed": {
            "type": "boolean",
            "readOnly": true
          },
          "isSpecialName": {
            "type": "boolean",
            "readOnly": true
          },
          "isClass": {
            "type": "boolean",
            "readOnly": true
          },
          "isNestedAssembly": {
            "type": "boolean",
            "readOnly": true
          },
          "isNestedFamANDAssem": {
            "type": "boolean",
            "readOnly": true
          },
          "isNestedFamily": {
            "type": "boolean",
            "readOnly": true
          },
          "isNestedFamORAssem": {
            "type": "boolean",
            "readOnly": true
          },
          "isNestedPrivate": {
            "type": "boolean",
            "readOnly": true
          },
          "isNestedPublic": {
            "type": "boolean",
            "readOnly": true
          },
          "isNotPublic": {
            "type": "boolean",
            "readOnly": true
          },
          "isPublic": {
            "type": "boolean",
            "readOnly": true
          },
          "isAutoLayout": {
            "type": "boolean",
            "readOnly": true
          },
          "isExplicitLayout": {
            "type": "boolean",
            "readOnly": true
          },
          "isLayoutSequential": {
            "type": "boolean",
            "readOnly": true
          },
          "isAnsiClass": {
            "type": "boolean",
            "readOnly": true
          },
          "isAutoClass": {
            "type": "boolean",
            "readOnly": true
          },
          "isUnicodeClass": {
            "type": "boolean",
            "readOnly": true
          },
          "isCOMObject": {
            "type": "boolean",
            "readOnly": true
          },
          "isContextful": {
            "type": "boolean",
            "readOnly": true
          },
          "isEnum": {
            "type": "boolean",
            "readOnly": true
          },
          "isMarshalByRef": {
            "type": "boolean",
            "readOnly": true
          },
          "isPrimitive": {
            "type": "boolean",
            "readOnly": true
          },
          "isValueType": {
            "type": "boolean",
            "readOnly": true
          },
          "isSignatureType": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecurityCritical": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecuritySafeCritical": {
            "type": "boolean",
            "readOnly": true
          },
          "isSecurityTransparent": {
            "type": "boolean",
            "readOnly": true
          },
          "structLayoutAttribute": {
            "$ref": "#/components/schemas/StructLayoutAttribute"
          },
          "typeInitializer": {
            "$ref": "#/components/schemas/ConstructorInfo"
          },
          "typeHandle": {
            "$ref": "#/components/schemas/RuntimeTypeHandle"
          },
          "guid": {
            "type": "string",
            "format": "uuid",
            "readOnly": true
          },
          "baseType": {
            "$ref": "#/components/schemas/Type"
          },
          "isSerializable": {
            "type": "boolean",
            "readOnly": true,
            "deprecated": true
          },
          "containsGenericParameters": {
            "type": "boolean",
            "readOnly": true
          },
          "isVisible": {
            "type": "boolean",
            "readOnly": true
          },
          "genericTypeParameters": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/Type"
            },
            "nullable": true,
            "readOnly": true
          },
          "declaredConstructors": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/ConstructorInfo"
            },
            "nullable": true,
            "readOnly": true
          },
          "declaredEvents": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/EventInfo"
            },
            "nullable": true,
            "readOnly": true
          },
          "declaredFields": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/FieldInfo"
            },
            "nullable": true,
            "readOnly": true
          },
          "declaredMembers": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/MemberInfo"
            },
            "nullable": true,
            "readOnly": true
          },
          "declaredMethods": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/MethodInfo"
            },
            "nullable": true,
            "readOnly": true
          },
          "declaredNestedTypes": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/TypeInfo"
            },
            "nullable": true,
            "readOnly": true
          },
          "declaredProperties": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/PropertyInfo"
            },
            "nullable": true,
            "readOnly": true
          },
          "implementedInterfaces": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/Type"
            },
            "nullable": true,
            "readOnly": true
          }
        },
        "additionalProperties": false
      },
      "UpdatePasswordRequest": {
        "type": "object",
        "properties": {
          "existingPassword": {
            "type": "string",
            "nullable": true
          },
          "newPassword": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "User": {
        "type": "object",
        "properties": {
          "userId": {
            "type": "integer",
            "format": "int32"
          },
          "userName": {
            "type": "string",
            "nullable": true
          },
          "emailId": {
            "type": "string",
            "nullable": true
          },
          "fullName": {
            "type": "string",
            "nullable": true
          },
          "role": {
            "type": "string",
            "nullable": true
          },
          "createdDate": {
            "type": "string",
            "format": "date-time"
          },
          "password": {
            "type": "string",
            "nullable": true
          },
          "projectName": {
            "type": "string",
            "nullable": true
          },
          "refreshToken": {
            "type": "string",
            "nullable": true
          },
          "refreshTokenExpiryTime": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "UserLogin": {
        "required": [
          "emailId",
          "password"
        ],
        "type": "object",
        "properties": {
          "emailId": {
            "minLength": 1,
            "type": "string"
          },
          "password": {
            "minLength": 1,
            "type": "string"
          }
        },
        "additionalProperties": false
      },
      "UserMasterNew": {
        "required": [
          "emailId",
          "fullName",
          "mobileNo",
          "password"
        ],
        "type": "object",
        "properties": {
          "userId": {
            "type": "integer",
            "format": "int32"
          },
          "emailId": {
            "minLength": 1,
            "type": "string"
          },
          "password": {
            "minLength": 1,
            "type": "string"
          },
          "createdDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          },
          "projectName": {
            "type": "string",
            "nullable": true
          },
          "fullName": {
            "minLength": 1,
            "type": "string"
          },
          "mobileNo": {
            "minLength": 1,
            "type": "string"
          },
          "extraId": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "UserMasterView": {
        "required": [
          "emailId",
          "fullName",
          "mobileNo",
          "password"
        ],
        "type": "object",
        "properties": {
          "userId": {
            "type": "integer",
            "format": "int32"
          },
          "emailId": {
            "minLength": 1,
            "type": "string"
          },
          "password": {
            "minLength": 1,
            "type": "string"
          },
          "fullName": {
            "minLength": 1,
            "type": "string"
          },
          "mobileNo": {
            "minLength": 1,
            "type": "string"
          }
        },
        "additionalProperties": false
      },
      "UserMasterViewClient": {
        "required": [
          "emailId",
          "fullName",
          "mobileNo",
          "password"
        ],
        "type": "object",
        "properties": {
          "userId": {
            "type": "integer",
            "format": "int32"
          },
          "emailId": {
            "minLength": 1,
            "type": "string"
          },
          "password": {
            "minLength": 1,
            "type": "string"
          },
          "fullName": {
            "minLength": 1,
            "type": "string"
          },
          "mobileNo": {
            "minLength": 1,
            "type": "string"
          },
          "clientId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "UserModel": {
        "type": "object",
        "properties": {
          "emailId": {
            "type": "string",
            "nullable": true
          },
          "password": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "UserView": {
        "type": "object",
        "properties": {
          "userId": {
            "type": "integer",
            "format": "int32"
          },
          "emailId": {
            "type": "string",
            "nullable": true
          },
          "fullName": {
            "type": "string",
            "nullable": true
          },
          "password": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "VerifyOtpRequest": {
        "type": "object",
        "properties": {
          "email": {
            "type": "string",
            "nullable": true
          },
          "otp": {
            "type": "string",
            "nullable": true
          },
          "newPassword": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "eComcartTbl": {
        "required": [
          "createdDate",
          "custId",
          "isOrderPlaced",
          "productId",
          "quantity",
          "userId"
        ],
        "type": "object",
        "properties": {
          "cartId": {
            "type": "integer",
            "format": "int32"
          },
          "productId": {
            "type": "integer",
            "format": "int32"
          },
          "custId": {
            "type": "integer",
            "format": "int32"
          },
          "quantity": {
            "type": "integer",
            "format": "int32"
          },
          "createdDate": {
            "type": "string",
            "format": "date-time"
          },
          "isOrderPlaced": {
            "type": "boolean"
          },
          "userId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "eComchildCategoryTbl": {
        "required": [
          "childCategoryName",
          "parentCategoryId"
        ],
        "type": "object",
        "properties": {
          "childCategoryId": {
            "type": "integer",
            "format": "int32"
          },
          "parentCategoryId": {
            "type": "integer",
            "format": "int32"
          },
          "childCategoryName": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string"
          },
          "logo": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "eComcustomerAddressTbl": {
        "required": [
          "addressLine2",
          "city",
          "custId",
          "title"
        ],
        "type": "object",
        "properties": {
          "addressId": {
            "type": "integer",
            "format": "int32"
          },
          "custId": {
            "type": "integer",
            "format": "int32"
          },
          "title": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string"
          },
          "city": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string"
          },
          "addressLine1": {
            "maxLength": 500,
            "minLength": 0,
            "type": "string",
            "nullable": true
          },
          "addressLine2": {
            "maxLength": 500,
            "minLength": 0,
            "type": "string"
          },
          "pinCode": {
            "maxLength": 6,
            "minLength": 0,
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "eComcustomerTbl": {
        "required": [
          "fullName",
          "mobileNo",
          "userId"
        ],
        "type": "object",
        "properties": {
          "custId": {
            "type": "integer",
            "format": "int32"
          },
          "mobileNo": {
            "maxLength": 10,
            "minLength": 0,
            "type": "string"
          },
          "email": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string",
            "nullable": true
          },
          "fullName": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string"
          },
          "userId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "eComorderTbl": {
        "required": [
          "addressId",
          "custId",
          "orderDate",
          "totalAmount",
          "userId"
        ],
        "type": "object",
        "properties": {
          "orderId": {
            "type": "integer",
            "format": "int32"
          },
          "orderDate": {
            "type": "string",
            "format": "date-time"
          },
          "custId": {
            "type": "integer",
            "format": "int32"
          },
          "totalAmount": {
            "type": "number",
            "format": "double"
          },
          "paymentNaration": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string",
            "nullable": true
          },
          "addressId": {
            "type": "integer",
            "format": "int32"
          },
          "userId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "eComparentCategoryTbl": {
        "required": [
          "parentCategoryName",
          "userId"
        ],
        "type": "object",
        "properties": {
          "parentCategoryId": {
            "type": "integer",
            "format": "int32"
          },
          "parentCategoryName": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string"
          },
          "logo": {
            "maxLength": 10,
            "minLength": 0,
            "type": "string",
            "nullable": true
          },
          "userId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "eComproductImagesTbl": {
        "required": [
          "imageName",
          "productId"
        ],
        "type": "object",
        "properties": {
          "imageId": {
            "type": "integer",
            "format": "int32"
          },
          "productId": {
            "type": "integer",
            "format": "int32"
          },
          "imageName": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string"
          }
        },
        "additionalProperties": false
      },
      "eComproductProperties": {
        "required": [
          "productId",
          "propertyName",
          "propoertyValue"
        ],
        "type": "object",
        "properties": {
          "propertiesId": {
            "type": "integer",
            "format": "int32"
          },
          "productId": {
            "type": "integer",
            "format": "int32"
          },
          "propertyName": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string"
          },
          "propoertyValue": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string"
          }
        },
        "additionalProperties": false
      },
      "eComproductTbl": {
        "required": [
          "childCategporyId",
          "description",
          "fullName",
          "price",
          "shortName",
          "sku",
          "thumbnailImage",
          "userId"
        ],
        "type": "object",
        "properties": {
          "productId": {
            "type": "integer",
            "format": "int32"
          },
          "shortName": {
            "maxLength": 100,
            "minLength": 0,
            "type": "string"
          },
          "fullName": {
            "maxLength": 250,
            "minLength": 0,
            "type": "string"
          },
          "sku": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string"
          },
          "price": {
            "type": "number",
            "format": "double"
          },
          "thumbnailImage": {
            "maxLength": 50,
            "minLength": 0,
            "type": "string"
          },
          "description": {
            "maxLength": 1000,
            "minLength": 0,
            "type": "string"
          },
          "creratedDate": {
            "maxLength": 10,
            "minLength": 0,
            "type": "string",
            "nullable": true
          },
          "childCategporyId": {
            "type": "integer",
            "format": "int32"
          },
          "userId": {
            "type": "integer",
            "format": "int32"
          }
        },
        "additionalProperties": false
      },
      "onBoardingCompany": {
        "type": "object",
        "properties": {
          "companyId": {
            "type": "integer",
            "format": "int32"
          },
          "companyName": {
            "type": "string",
            "nullable": true
          },
          "pinCode": {
            "type": "string",
            "nullable": true
          },
          "address": {
            "type": "string",
            "nullable": true
          },
          "phone": {
            "type": "string",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "onboardingMaster": {
        "required": [
          "masterFor",
          "masterName"
        ],
        "type": "object",
        "properties": {
          "masterId": {
            "type": "integer",
            "format": "int32"
          },
          "masterFor": {
            "maxLength": 500,
            "minLength": 1,
            "type": "string"
          },
          "masterName": {
            "maxLength": 1000,
            "minLength": 1,
            "type": "string"
          },
          "parentMasterId": {
            "type": "integer",
            "format": "int32",
            "nullable": true
          }
        },
        "additionalProperties": false
      },
      "studentFeesBatch": {
        "required": [
          "batchName"
        ],
        "type": "object",
        "properties": {
          "batchId": {
            "type": "integer",
            "format": "int32"
          },
          "batchName": {
            "minLength": 1,
            "type": "string"
          },
          "createdDate": {
            "type": "string",
            "format": "date-time",
            "nullable": true
          }
        },
        "additionalProperties": false
      }
    }
  }
}