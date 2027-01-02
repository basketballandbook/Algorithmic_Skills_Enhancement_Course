CXX = g++
CXXFLAGS = -std=c++11 -O2 -Wall -Wextra

all: game gen_data train test tactics_test play net_pick human_vs_net human_vs_net_all

game: game.cpp gomoku.cpp teacher.cpp gomoku.h
	$(CXX) $(CXXFLAGS) -o game game.cpp gomoku.cpp teacher.cpp

gen_data: gen_data.cpp gomoku.cpp teacher.cpp features.cpp gomoku.h features.h
	$(CXX) $(CXXFLAGS) -o gen_data gen_data.cpp gomoku.cpp teacher.cpp features.cpp

train: train.cpp nn.cpp features.h nn.h
	$(CXX) $(CXXFLAGS) -o train train.cpp nn.cpp

test: test.cpp nn.cpp features.h nn.h
	$(CXX) $(CXXFLAGS) -o test test.cpp nn.cpp

tactics_test: tactics_test.cpp gomoku.cpp teacher.cpp features.cpp nn.cpp gomoku.h features.h nn.h
	$(CXX) $(CXXFLAGS) -o tactics_test tactics_test.cpp gomoku.cpp teacher.cpp features.cpp nn.cpp

play: play.cpp nn.cpp gomoku.cpp teacher.cpp features.cpp gomoku.h features.h nn.h
	$(CXX) $(CXXFLAGS) -o play play.cpp nn.cpp gomoku.cpp teacher.cpp features.cpp

net_pick: net_pick.cpp gomoku.cpp features.cpp nn.cpp gomoku.h features.h nn.h
	$(CXX) $(CXXFLAGS) -o net_pick net_pick.cpp gomoku.cpp features.cpp nn.cpp

human_vs_net: human_vs_net.cpp gomoku.cpp features.cpp nn.cpp gomoku.h features.h nn.h
	$(CXX) $(CXXFLAGS) -o human_vs_net human_vs_net.cpp gomoku.cpp features.cpp nn.cpp

human_vs_net_all: human_vs_net_all.cpp gomoku.cpp features.cpp nn.cpp gomoku.h features.h nn.h
	$(CXX) $(CXXFLAGS) -o human_vs_net_all human_vs_net_all.cpp gomoku.cpp features.cpp nn.cpp

clean:
	-rm -f game gen_data train test tactics_test play net_pick human_vs_net human_vs_net_all *.exe

.PHONY: all clean
