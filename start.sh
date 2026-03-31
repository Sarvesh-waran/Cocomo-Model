#!/bin/bash
echo "=========================================="
echo "  COCOMO Estimator — Quick Start"
echo "=========================================="

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "\n${YELLOW}Step 1: Starting Backend...${NC}"
cd backend
mvn clean install -DskipTests -q
mvn spring-boot:run &
BACKEND_PID=$!
echo -e "${GREEN}✓ Backend starting (PID: $BACKEND_PID)${NC}"

echo -e "\n${YELLOW}Step 2: Waiting for backend to be ready...${NC}"
sleep 15

echo -e "\n${YELLOW}Step 3: Starting Frontend...${NC}"
cd ../frontend
npm install --silent
npm run dev &
FRONTEND_PID=$!
echo -e "${GREEN}✓ Frontend starting (PID: $FRONTEND_PID)${NC}"

echo -e "\n=========================================="
echo -e "${GREEN}✓ App running at: http://localhost:5173${NC}"
echo -e "${GREEN}✓ API running at: http://localhost:8080/api${NC}"
echo "=========================================="
echo ""
echo "Login credentials:"
echo "  Admin:   admin@cocomo.com   / Admin@123"
echo "  Manager: manager@cocomo.com / Manager@123"
echo "  Dev:     dev@cocomo.com     / Dev@123"
echo ""
echo "Press Ctrl+C to stop both servers"
wait $BACKEND_PID $FRONTEND_PID
