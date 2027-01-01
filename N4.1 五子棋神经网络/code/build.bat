@echo off
rem Build the course programs (needs g++ in PATH, for example Dev-C++ MinGW).
g++ -std=c++11 -O2 -Wall -Wextra -o game.exe game.cpp gomoku.cpp
if errorlevel 1 exit /b 1
g++ -std=c++11 -O2 -Wall -Wextra -o gen_data.exe gen_data.cpp gomoku.cpp features.cpp
if errorlevel 1 exit /b 1
g++ -std=c++11 -O2 -Wall -Wextra -o train.exe train.cpp nn.cpp
if errorlevel 1 exit /b 1
g++ -std=c++11 -O2 -Wall -Wextra -o test.exe test.cpp nn.cpp
if errorlevel 1 exit /b 1
g++ -std=c++11 -O2 -Wall -Wextra -o play.exe play.cpp nn.cpp gomoku.cpp features.cpp
if errorlevel 1 exit /b 1
g++ -std=c++11 -O2 -Wall -Wextra -o net_pick.exe net_pick.cpp gomoku.cpp features.cpp nn.cpp
if errorlevel 1 exit /b 1
g++ -std=c++11 -O2 -Wall -Wextra -o human_vs_net.exe human_vs_net.cpp gomoku.cpp features.cpp nn.cpp
if errorlevel 1 exit /b 1
g++ -std=c++11 -O2 -Wall -Wextra -o human_vs_net_all.exe human_vs_net_all.cpp gomoku.cpp features.cpp nn.cpp
if errorlevel 1 exit /b 1
g++ -std=c++11 -O2 -Wall -Wextra -o threat_diag.exe threat_diag.cpp tactics.cpp gomoku.cpp features.cpp nn.cpp
if errorlevel 1 exit /b 1
g++ -std=c++11 -O2 -Wall -Wextra -o human_vs_net_smart.exe human_vs_net_smart.cpp tactics.cpp gomoku.cpp features.cpp nn.cpp
if errorlevel 1 exit /b 1
echo.
echo build ok: game.exe gen_data.exe train.exe test.exe play.exe net_pick.exe human_vs_net.exe human_vs_net_all.exe threat_diag.exe human_vs_net_smart.exe
